const mongoose = require('mongoose');

const bookingLinkSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    linkId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

bookingLinkSchema.index({ userId: 1 });

module.exports = mongoose.model('BookingLink', bookingLinkSchema);
