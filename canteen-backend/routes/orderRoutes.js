import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// GET all orders (filtered by canteenId or userId if provided)
router.get('/', (req, res) => {
  const { canteenId, userId } = req.query;
  if (canteenId) {
    res.json(Order.getByCanteen(canteenId));
  } else if (userId) {
    res.json(Order.getByUser(userId));
  } else {
    res.json(Order.getAll());
  }
});

// POST place a new order
router.post('/', (req, res) => {
  console.log('Placing order:', req.body);
  try {
    const newOrder = Order.add(req.body);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PATCH mark order as completed
router.patch('/:id/status', (req, res) => {
  const { status } = req.body; // Allows marking as 'completed'
  const updatedOrder = Order.updateStatus(req.params.id, status || 'completed');
  if (updatedOrder) {
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

export default router;
