import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  bookingId: { type: String, required: true },
  method: { type: String, required: true },
  amount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Payment', paymentSchema);
