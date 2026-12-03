<?php
// api/create-order.php
// PHP implementation of Razorpay order creation for Apache/PHP hostings (Hostinger)

// Disable error display for security
ini_set('display_errors', 0);
error_reporting(0);

// Set header for JSON response
header('Content-Type: application/json');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get POST body
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!isset($data['amount'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Amount is required']);
    exit;
}

$amount = $data['amount'];
$receipt = isset($data['receipt']) ? $data['receipt'] : 'receipt_' . time();

// Load secure configuration generated from .env during build
$config_file = __DIR__ . '/config.php';
if (file_exists($config_file)) {
    $config = require $config_file;
    $key_id = isset($config['razorpay_key_id']) ? $config['razorpay_key_id'] : '';
    $key_secret = isset($config['razorpay_key_secret']) ? $config['razorpay_key_secret'] : '';
} else {
    $key_id = getenv('VITE_RAZORPAY_KEY_ID') ?: getenv('RAZORPAY_KEY_ID') ?: '';
    $key_secret = getenv('RAZORPAY_KEY_SECRET') ?: '';
}

if (empty($key_id) || empty($key_secret)) {
    http_response_code(500);
    echo json_encode(['error' => 'Payment credentials not configured']);
    exit;
}

// Extract booking metadata to include as Razorpay notes for manual verification / collision fallback
$full_name = isset($data['fullName']) ? trim($data['fullName']) : 'Unknown';
$email = isset($data['email']) ? trim($data['email']) : 'N/A';
$phone = isset($data['phone']) ? trim($data['phone']) : 'N/A';
$visit_date = isset($data['visitDate']) ? trim($data['visitDate']) : 'N/A';
$adults = isset($data['adults']) ? intval($data['adults']) : 0;
$children = isset($data['children']) ? intval($data['children']) : 0;
$booking_type = isset($data['bookingType']) ? trim($data['bookingType']) : 'N/A';
$customer_notes = isset($data['notes']) ? trim($data['notes']) : '';

// Create order data, including notes metadata for transaction fallback in Razorpay Dashboard
$order_data = [
    'amount' => $amount,
    'currency' => 'INR',
    'receipt' => $receipt,
    'notes' => [
        'customer_name' => substr($full_name, 0, 40),
        'customer_email' => substr($email, 0, 40),
        'customer_phone' => substr($phone, 0, 20),
        'visit_date' => $visit_date,
        'booking_type' => substr($booking_type, 0, 40),
        'guests' => "Adults: $adults, Children: $children",
        'special_requests' => substr($customer_notes, 0, 100)
    ]
];

// Initialize cURL
$ch = curl_init('https://api.razorpay.com/v1/orders');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($order_data));
curl_setopt($ch, CURLOPT_USERPWD, $key_id . ':' . $key_secret);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json'
]);

$response = curl_exec($ch);
$http_status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($http_status === 200 || $http_status === 201) {
    http_response_code(200);
    echo $response;
} else {
    http_response_code($http_status ? $http_status : 500);
    echo json_encode([
        'error' => 'Failed to create order',
        'details' => json_decode($response, true)
    ]);
}
?>
