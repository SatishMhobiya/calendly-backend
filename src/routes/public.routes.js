const router = require('express').Router();
const { body } = require('express-validator');
const publicController = require('../controllers/public.controller');

router.get('/booking-links/:linkId', publicController.getBookingLinkInfo);

router.get('/booking-links/:linkId/slots', publicController.getAvailableSlots);

router.post(
  '/booking-links/:linkId/book',
  [
    body('date')
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Date must be in YYYY-MM-DD format'),
    body('time')
      .matches(/^\d{2}:\d{2}$/)
      .withMessage('Time must be in HH:MM format'),
    body('bookerName').notEmpty().trim().withMessage('Name is required'),
    body('bookerEmail').isEmail().normalizeEmail().withMessage('Valid email is required'),
  ],
  publicController.createBooking
);

module.exports = router;
