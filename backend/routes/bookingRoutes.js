const express = require('express');
const {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', authenticate, createBooking);
router.get('/mine', authenticate, getMyBookings);
router.get('/owner', authenticate, authorizeRoles('OWNER', 'ADMIN'), getOwnerBookings);
router.patch('/:id/status', authenticate, updateBookingStatus);

module.exports = router;
