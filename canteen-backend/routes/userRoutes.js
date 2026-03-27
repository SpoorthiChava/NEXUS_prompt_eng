import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Register a new user
router.post('/register', (req, res) => {
  const { phone } = req.body;
  if (User.getByPhone(phone)) {
    return res.status(400).json({ message: 'User with this phone number already exists' });
  }
  const newUser = User.add(req.body);
  res.status(201).json(newUser);
});

// Login with name and password
router.post('/login', (req, res) => {
  const { name, password, role } = req.body;
  const user = User.getByName(name);
  if (user) {
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }
    if (user.role === role) {
      res.json(user);
    } else {
      res.status(401).json({ message: 'Role mismatch' });
    }
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

export default router;
