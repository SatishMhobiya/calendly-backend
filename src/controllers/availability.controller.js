const { validationResult } = require('express-validator');
const Availability = require('../models/Availability');

exports.getAvailability = async (req, res, next) => {
  try {
    const items = await Availability.find({ userId: req.user._id }).sort({
      date: 1,
      startTime: 1,
    });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.createAvailability = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { date, startTime, endTime } = req.body;

    if (startTime >= endTime) {
      return res.status(400).json({ message: 'End time must be after start time' });
    }

    const today = new Date().toISOString().split('T')[0];
    if (date < today) {
      return res.status(400).json({ message: 'Cannot set availability for past dates' });
    }

    const availability = await Availability.create({
      userId: req.user._id,
      date,
      startTime,
      endTime,
    });

    res.status(201).json(availability);
  } catch (error) {
    next(error);
  }
};

exports.deleteAvailability = async (req, res, next) => {
  try {
    const availability = await Availability.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!availability) {
      return res.status(404).json({ message: 'Availability not found' });
    }

    await availability.deleteOne();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    next(error);
  }
};
