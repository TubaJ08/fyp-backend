import Contact from '../models/Contact.js';

export const getAllBookings = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {};
    if (status) {
      filter.status = status; // match exact status
    }

    const bookings = await Contact.find(filter); // filter by status if provided

    const formatted = bookings.map(booking => ({
      orderId: booking._id.toString().slice(-6),
      customerName: `${booking.firstName} ${booking.lastName}`,
      service: booking.service,
      date: booking.createdAt,
      status: booking.status,
      amount: 100,
      fullDetails: booking
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ error: 'Server error' });
  }
};


export const getMonthlyBookings = async (req, res) => {
  try {
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const endOfMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);

    const count = await Contact.countDocuments({
      createdAt: {
        $gte: startOfMonth,
        $lte: endOfMonth
      }
    });

    res.json({ totalBookings: count });
  } catch (error) {
    console.error('Error fetching monthly bookings:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
export const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updated = await Contact.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ message: 'Status updated successfully', updated });
  } catch (error) {
    console.error('Error updating booking status:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


export const getServicePopularity = async (req, res) => {
  try {
    const data = await Contact.aggregate([
      {
        $match: {
          category: { $ne: null }
        }
      },
      {
        $group: {
          _id: '$category',
          value: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          value: 1
        }
      },
      { $sort: { value: -1 } }
    ]);

    res.json(data);
  } catch (error) {
    console.error('Error fetching service popularity:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const getMonthlyRevenue = async (req, res) => {
  try {
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const endOfMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);

    const bookings = await Contact.find({
      createdAt: {
        $gte: startOfMonth,
        $lte: endOfMonth
      }
    });

    // Calculate revenue: assume $100 per booking or replace with booking.amount if dynamic
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.amount || 100), 0);

    res.json({ totalRevenue });
  } catch (error) {
    console.error('Error fetching monthly revenue:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};