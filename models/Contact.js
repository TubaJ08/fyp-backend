import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    service: { type: String, required: true },
    category: { type: String }, // ✅ added category
    user:{ type: mongoose.Schema.Types.ObjectId, ref: 'User'},
    message: { type: String },
    address: { type: String },

    // ✅ NEW: Booking Date and Time
    bookingDate: { type: Date }, // stores selected calendar date
    bookingTime: { type: String }, // stores selected time as string, e.g. "10:30 AM"

    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const Contact = mongoose.model('Contact', contactSchema);
export default Contact;
