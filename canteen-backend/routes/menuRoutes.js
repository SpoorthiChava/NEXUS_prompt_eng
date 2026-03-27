import express from 'express';
import Menu from '../models/Menu.js';

const router = express.Router();

// GET all menu items
router.get('/', (req, res) => {
  res.json(Menu.getAll());
});

// POST add a new menu item
router.post('/', (req, res) => {
  try {
    const newItem = Menu.add(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a menu item
router.delete('/:id', (req, res) => {
  const success = Menu.delete(req.params.id);
  if (success) {
    res.json({ message: 'Menu item deleted successfully' });
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

// PATCH mark item as special
router.patch('/:id/special', (req, res) => {
  const updatedItem = Menu.toggleSpecial(req.params.id);
  if (updatedItem) {
    res.json(updatedItem);
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

export default router;
