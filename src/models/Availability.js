const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: { type: String, required: true },       // YYYY-MM-DD
    startTime: { type: String, required: true },  // HH:MM (24h)
    endTime: { type: String, required: true },    // HH:MM (24h)
  },
  { timestamps: true }
);

availabilitySchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('Availability', availabilitySchema);
