import { Router } from 'express';
import CrewRequest from '../models/CrewRequest.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, companyName, workEmail, contactNumber, industry } = req.body;

    if (!firstName || !lastName || !companyName || !workEmail || !industry) {
      return res.status(400).json({ error: 'Please fill all required fields.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail)) {
      return res.status(400).json({ error: 'Please enter a valid work email.' });
    }

    const request = await CrewRequest.create({
      firstName,
      lastName,
      companyName,
      workEmail,
      contactNumber: contactNumber || '',
      industry,
    });

    res.status(201).json({ message: 'Crew request submitted successfully.', id: request._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit request. Please try again.' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const requests = await CrewRequest.find().sort({ createdAt: -1 }).limit(50);
    res.json(requests);
  } catch {
    res.status(500).json({ error: 'Failed to fetch requests.' });
  }
});

export default router;
