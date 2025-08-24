const express = require('express');
const Entry = require('../models/Entry');
const router = express.Router();

// Get all entries for a date
router.get('/:date', async (req, res) => {
  const entries = await Entry.find({ date: req.params.date });
  res.json(entries);
});

// Add new entry
router.post('/', async (req, res) => {
  const entry = new Entry(req.body);
  await entry.save();
  res.json(entry);
});

// Edit entry
router.put('/:id', async (req, res) => {
  const entry = await Entry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(entry);
});

// Delete entry
router.delete('/:id', async (req, res) => {
  await Entry.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;