const crypto = require('crypto');
const BookingLink = require('../models/BookingLink');
const Booking = require('../models/Booking');

exports.generateLink = async (req, res, next) => {
  try {
    const linkId = crypto.randomBytes(8).toString('hex');

    const bookingLink = await BookingLink.create({
      userId: req.user._id,
      linkId,
    });

    res.status(201).json(bookingLink);
  } catch (error) {
    next(error);
  }
};

exports.getMyLinks = async (req, res, next) => {
  try {
    const links = await BookingLink.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(links);
  } catch (error) {
    next(error);
  }
};

exports.getMyBookings = async (req, res, next) => {
  try {
    const links = await BookingLink.find({ userId: req.user._id });
    const linkIds = links.map((l) => l.linkId);

    const bookings = await Booking.find({ bookingLinkId: { $in: linkIds } }).sort({
      date: 1,
      time: 1,
    });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};
