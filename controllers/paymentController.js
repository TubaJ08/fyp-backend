import Stripe from 'stripe';
import dotenv from 'dotenv';
import Payment from '../models/Payment.js';

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createStripePaymentIntent = async (req, res) => {
  const { amount } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,  // Stripe uses smallest currency unit (paisa)
      currency: 'usd',       // Or 'pkr' if supported in your Stripe account
    });
    res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const recordPayment = async (req, res) => {
  const { bookingId, method, amount } = req.body;
  try {
    const payment = new Payment({ bookingId, method, amount });
    await payment.save();
    res.status(200).json({ message: 'Payment recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


