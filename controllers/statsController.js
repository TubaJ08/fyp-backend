// controllers/stats.controller.js
import Order from '../models/Order.js'; // Adjust path

export const getServicePopularity = async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $group: {
          _id: '$serviceCategory', // or '$service.name' if nested
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          name: '$_id',
          value: '$count',
          _id: 0,
        },
      },
    ]);

    res.json(result);
  } catch (err) {
    console.error('Failed to fetch popularity data', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
