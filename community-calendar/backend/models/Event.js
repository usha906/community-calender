const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  date: { type: Date, required: true },
  endDate: { type: Date },
  time: { type: String, default: '' },
  location: { type: String, default: '' },
  category: {
    type: String,
    enum: ['community', 'sports', 'arts', 'education', 'social', 'volunteer', 'other'],
    default: 'other'
  },
  color: { type: String, default: '#6366f1' },
  organizer: { type: String, default: 'Community' },
  attendees: { type: Number, default: 0 },
  maxAttendees: { type: Number, default: null },
  isAllDay: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
