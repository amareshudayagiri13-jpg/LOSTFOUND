const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['lost', 'found'],
    required: true
  },
  itemName: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['Electronics', 'Wallet', 'Keys', 'Books', 'Bag', 'ID Card', 'Clothes', 'Other'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  image: {
    type: String, // Cloudinary URL
    required: true
  },
  postedBy: {
    type: String, // Just student name, no login needed
    required: true
  },
  contact: {
    type: String, // Phone or WhatsApp number
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'returned'],
    default: 'active'
  }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
