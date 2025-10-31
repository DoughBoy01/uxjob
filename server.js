import express from 'express';
import Stripe from 'stripe';

const app = express();
const port = 3001;

// Replace with your actual Stripe secret key
const stripe = new Stripe('sk_test_your_secret_key_here');

app.use(express.json());

app.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});