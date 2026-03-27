import express from 'express';
import Canteen from '../models/Canteen.js';

const router = express.Router();

// GET all canteens
router.get('/', (req, res) => {
  res.json(Canteen.getAll());
});

// POST register a new canteen
router.post('/', (req, res) => {
  try {
    const newCanteen = Canteen.add(req.body);
    res.status(201).json(newCanteen);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
