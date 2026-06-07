
import express from 'express';
import { getAllBookings, getMonthlyBookings, updateBookingStatus, getServicePopularity, getMonthlyRevenue,  } from '../controllers/bookingController.js';
import Contact from '../models/Contact.js'  ; // ✅ Required for /pending-count route


const router = express.Router();

router.get('/', getAllBookings);
router.get('/monthly-count', getMonthlyBookings);
router.put('/:id/status', updateBookingStatus);
router.get('/analytics/service-popularity', getServicePopularity); 

router.get('/pending-count', async (req, res) => {
  try {
    const count = await Contact.countDocuments({ status: 'Pending' });
    res.json({ pendingCount: count });
  } catch (error) {
    console.error('Error fetching pending orders count:', error);
    res.status(500).json({ error: 'Failed to fetch pending count' });
  }
});

router.get('/category-share', async (req, res) => {
  try {
    const pipeline = [
      {
        $group: {
          _id: '$service',
          count: { $sum: 1 }
        }
      }
    ];

    const result = await Contact.aggregate(pipeline);

    const total = result.reduce((sum, item) => sum + item.count, 0);
    const formatted = result.map(item => ({
      name: item._id,
      count: item.count,
      share: ((item.count / total) * 100).toFixed(1)
    }));

    res.json(formatted);
  } catch (error) {
    console.error('Error getting market share:', error);
    res.status(500).json({ error: 'Failed to get category share' });
  }
});

router.get('/monthly-revenue', getMonthlyRevenue);


export default router;
