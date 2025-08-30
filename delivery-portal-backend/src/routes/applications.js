import express from 'express';
import { auth } from "../middleware/auth.js";

import Application from '../models/Application.js';

const router = express.Router();

// Manager creates new application
router.post('/create', auth(['manager']), async (req, res) => {
  try {
    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// All users can list applications
router.get('/list', auth(), async (req, res) => {
  try {
    const applications = await Application.find();
    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
