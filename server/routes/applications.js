import { Router } from 'express';
import Application from '../models/Application.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, trade, experience, certifications, availability } =
      req.body;

    if (!firstName || !lastName || !email || !trade || !experience || !availability) {
      return res.status(400).json({ error: 'Please fill all required fields.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email.' });
    }

    const application = await Application.create({
      firstName,
      lastName,
      email,
      phone: phone || '',
      trade,
      experience,
      certifications: certifications || '',
      availability,
    });

    res.status(201).json({ message: 'Application submitted successfully.', id: application._id });
  } catch {
    res.status(500).json({ error: 'Failed to submit application. Please try again.' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 }).limit(50);
    res.json(applications);
  } catch {
    res.status(500).json({ error: 'Failed to fetch applications.' });
  }
});

export default router;
