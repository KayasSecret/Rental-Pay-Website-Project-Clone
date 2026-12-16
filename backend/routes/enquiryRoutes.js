const express = require('express');
const {
  createEnquiry,
  getMyEnquiries,
  getOwnerEnquiries,
  updateEnquiryStatus,
} = require('../controllers/enquiryController');
const { authenticate, optionalAuth } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', optionalAuth, createEnquiry);
router.get('/mine', authenticate, getMyEnquiries);
router.get('/owner', authenticate, authorizeRoles('OWNER', 'ADMIN'), getOwnerEnquiries);
router.patch('/:id/status', authenticate, authorizeRoles('OWNER', 'ADMIN'), updateEnquiryStatus);

module.exports = router;
