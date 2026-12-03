import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import Razorpay from 'razorpay'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [
      react(),
      {
        name: 'razorpay-api-mock',
        configureServer(server) {
          server.middlewares.use('/api/create-order', (req, res, next) => {
            if (req.method !== 'POST') return next();
            
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', async () => {
               try {
                  const data = JSON.parse(body);
                  const razorpay = new Razorpay({
                      key_id: env.VITE_RAZORPAY_KEY_ID,
                      key_secret: env.RAZORPAY_KEY_SECRET,
                  });
                  const order = await razorpay.orders.create({
                      amount: data.amount,
                      currency: 'INR',
                      receipt: 'receipt_local'
                  });
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(order));
               } catch(err) {
                  res.statusCode = 500;
                  res.end(JSON.stringify({ error: err.message }));
               }
            });
          });
        }
      }
    ],
    server: {
      allowedHosts: true, // Allows all hosts, including ngrok
    }
  }
})
