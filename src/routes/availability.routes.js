const router = require('express').Router();
const { body } = require('express-validator');
const availabilityController = require('../controllers/availability.controller');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', availabilityController.getAvailability);

router.post(
  '/',
  [
    body('date')
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Date must be in YYYY-MM-DD format'),
    body('startTime')
      .matches(/^\d{2}:\d{2}$/)
      .withMessage('Start time must be in HH:MM format'),
    body('endTime')
      .matches(/^\d{2}:\d{2}$/)
      .withMessage('End time must be in HH:MM format'),
  ],
  availabilityController.createAvailability
);

router.delete('/:id', availabilityController.deleteAvailability);

module.exports = router;
