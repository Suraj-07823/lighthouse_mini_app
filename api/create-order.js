import Razorpay from 'razorpay';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { 
        amount, 
        receipt = `receipt_${Date.now()}`,
        fullName,
        email,
        phone,
        visitDate,
        adults,
        children,
        bookingType,
        notes: customerNotes
    } = req.body;

    if (!amount) {
        return res.status(400).json({ error: 'Amount is required' });
    }
    try {
        const key_id = process.env.VITE_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
        const key_secret = process.env.RAZORPAY_KEY_SECRET;

        if (!key_id || !key_secret) {
            console.error('Missing Razorpay credentials in environment variables');
            return res.status(500).json({ error: 'Server configuration error: missing payment credentials' });
        }

        const razorpay = new Razorpay({
            key_id: key_id,
            key_secret: key_secret,
        });

        const options = {
            amount: amount, // amount in paise
            currency: 'INR',
            receipt: receipt,
            notes: {
                customer_name: (fullName || 'Unknown').slice(0, 40),
                customer_email: (email || 'N/A').slice(0, 40),
                customer_phone: (phone || 'N/A').slice(0, 20),
                visit_date: visitDate || 'N/A',
                booking_type: (bookingType || 'N/A').slice(0, 40),
                guests: `Adults: ${adults || 0}, Children: ${children || 0}`,
                special_requests: (customerNotes || '').slice(0, 100)
            }
        };

        const order = await razorpay.orders.create(options);
        return res.status(200).json(order);
    } catch (error) {
        console.error('Error creating Razorpay order:', error);
        return res.status(500).json({ error: 'Failed to create order', details: error.message });
    }
}
