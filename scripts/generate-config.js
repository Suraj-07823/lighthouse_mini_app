import fs from 'fs';
import path from 'path';

function loadEnv() {
    const envPath = path.join(process.cwd(), '.env');
    if (!fs.existsSync(envPath)) {
        console.warn('⚠️ No .env file found at project root.');
        return {};
    }
    const content = fs.readFileSync(envPath, 'utf-8');
    const env = {};
    content.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const index = trimmed.indexOf('=');
        if (index === -1) return;
        const key = trimmed.slice(0, index).trim();
        let val = trimmed.slice(index + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        env[key] = val;
    });
    return env;
}

const env = loadEnv();
const keyId = env.VITE_RAZORPAY_KEY_ID || '';
const keySecret = env.RAZORPAY_KEY_SECRET || '';

const configContent = `<?php
// Auto-generated during build. Do not edit directly.
return [
    'razorpay_key_id' => '${keyId}',
    'razorpay_key_secret' => '${keySecret}'
];
?>`;

const distApiDir = path.join(process.cwd(), 'dist', 'api');

if (!fs.existsSync(distApiDir)) {
    fs.mkdirSync(distApiDir, { recursive: true });
}

fs.writeFileSync(path.join(distApiDir, 'config.php'), configContent, 'utf-8');
console.log('✓ Secure PHP config file generated at dist/api/config.php');

