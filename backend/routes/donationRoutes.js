const express = require('express');
const { createDonation, getDonations } = require('../controllers/donationController');
const { optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getDonations);
router.post('/', optionalAuth, createDonation);

module.exports = router;
