import express from 'express';
import { auth } from "../middleware/auth.js";

import Hub from '../models/Hub.js';

const router = express.Router();

// Manager-only: create hub
router.post('/create', auth(['manager']), async (req, res) => {
  try {
    const hub = new Hub(req.body);
    await hub.save();
    res.status(201).json(hub);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// All users: list hubs
router.get('/list', auth(), async (req, res) => {
  try {
    const hubs = await Hub.find();
    res.json(hubs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
