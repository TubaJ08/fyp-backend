import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    serviceType: { type: String, required: true },  // Example: AC Repair, Plumbing
    bookingDate: { type: Date, required: true },
    status: { type: String, default: 'Pending' },   // Pending, Completed, Cancelled
    address: { type: String, required: true },
    phone: { type: String, required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
