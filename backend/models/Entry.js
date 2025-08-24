const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
  date: { type: String, required: true },
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['income', 'expense'], required: true }
});

module.exports = mongoose.model('Entry', EntrySchema);