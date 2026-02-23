const { validationResult } = require('express-validator');
const BookingLink = require('../models/BookingLink');
const Availability = require('../models/Availability');
const Booking = require('../models/Booking');
const { generateTimeSlots } = require('../utils/timeSlots');

exports.getBookingLinkInfo = async (req, res, next) => {
  try {
    const { linkId } = req.params;

    const bookingLink = await BookingLink.findOne({ linkId });
    if (!bookingLink) {
      return res.status(404).json({ message: 'Booking link not found' });
    }

    const today = new Date().toISOString().split('T')[0];

    const availabilities = await Availability.find({
      userId: bookingLink.userId,
      date: { $gte: today },
    }).sort({ date: 1 });

    const availableDates = [...new Set(availabilities.map((a) => a.date))];

    res.json({ linkId: bookingLink.linkId, availableDates });
  } catch (error) {
    next(error);
  }
};

exports.getAvailableSlots = async (req, res, next) => {
  try {
    const { linkId } = req.params;
    const { date } = req.query;

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: 'Valid date (YYYY-MM-DD) is required' });
    }

    const bookingLink = await BookingLink.findOne({ linkId });
    if (!bookingLink) {
      return res.status(404).json({ message: 'Booking link not found' });
    }

    const availabilities = await Availability.find({
      userId: bookingLink.userId,
      date,
    });

    if (!availabilities.length) {
      return res.json({ slots: [] });
    }

    const bookings = await Booking.find({ bookingLinkId: linkId, date });
    const bookedTimes = new Set(bookings.map((b) => b.time));

    const allSlots = [];
    for (const avail of availabilities) {
      allSlots.push(...generateTimeSlots(avail.startTime, avail.endTime));
    }

    const uniqueSorted = [...new Set(allSlots)].sort();
    const availableSlots = uniqueSorted.filter((s) => !bookedTimes.has(s));

    res.json({ slots: availableSlots });
  } catch (error) {
    next(error);
  }
};

exports.createBooking = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { linkId } = req.params;
    const { date, time, bookerName, bookerEmail } = req.body;

    const bookingLink = await BookingLink.findOne({ linkId });
    if (!bookingLink) {
      return res.status(404).json({ message: 'Booking link not found' });
    }

    const availabilities = await Availability.find({
      userId: bookingLink.userId,
      date,
    });

    if (!availabilities.length) {
      return res.status(400).json({ message: 'No availability defined for this date' });
    }

    let isValidSlot = false;
    for (const avail of availabilities) {
      if (generateTimeSlots(avail.startTime, avail.endTime).includes(time)) {
        isValidSlot = true;
        break;
      }
    }

    if (!isValidSlot) {
      return res.status(400).json({ message: 'Invalid time slot' });
    }

    const existing = await Booking.findOne({ bookingLinkId: linkId, date, time });
    if (existing) {
      return res.status(409).json({ message: 'This slot has already been booked' });
    }

    const booking = await Booking.create({
      bookingLinkId: linkId,
      date,
      time,
      bookerName,
      bookerEmail,
    });

    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
};
