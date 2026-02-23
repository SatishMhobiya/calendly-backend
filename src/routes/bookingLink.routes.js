const router = require('express').Router();
const bookingLinkController = require('../controllers/bookingLink.controller');
const auth = require('../middleware/auth');

router.use(auth);

router.post('/', bookingLinkController.generateLink);
router.get('/', bookingLinkController.getMyLinks);
router.get('/bookings', bookingLinkController.getMyBookings);

module.exports = router;
