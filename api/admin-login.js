export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { username, password } = req.body || {};

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    const expectedUser = process.env.ADMIN_USER || process.env.VITE_ADMIN_USER || 'admin';
    const expectedPass = process.env.ADMIN_PASS || process.env.VITE_ADMIN_PASS || 'lighthouse@2026';

    if (username === expectedUser && password === expectedPass) {
        return res.status(200).json({ success: true, message: 'Authenticated successfully' });
    }

    return res.status(401).json({ error: 'Invalid username or password' });
}
