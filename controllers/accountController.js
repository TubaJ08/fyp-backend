import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import Contact from '../models/Contact.js';


// GET /api/account/profile
export const getProfile = async (req, res) => {
  res.json(req.user);
};

// PUT /api/account/profile
export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
    user.address = req.body.address || user.address;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// PUT /api/account/change-password
export const changePassword = async (req, res) => {
  const user = await User.findById(req.user._id);

  const { currentPassword, newPassword } = req.body;

  if (user && (await bcrypt.compare(currentPassword, user.password))) {
    user.password = newPassword;  // Hash middleware assumed in User.js
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } else {
    res.status(400).json({ message: 'Current password is incorrect' });
  }
};


export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Contact.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
};



// PATCH /api/account/bookings/:id/status
export const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const booking = await Contact.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;  // ✅ Add 'status' field in frontend (even if not stored in Contact model before)
    await booking.save();

    res.json({ message: 'Booking status updated successfully', booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update status' });
  }
};

// DELETE /api/account/bookings/:id
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Contact.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.deleteOne();

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to cancel booking' });
  }
};