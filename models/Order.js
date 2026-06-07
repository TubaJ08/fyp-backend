import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: String,
  customerName: String,
  service: String,
  date: Date,
  status: String,
  amount: Number,
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

export default Order;
