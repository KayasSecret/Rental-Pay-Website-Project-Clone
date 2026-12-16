const express = require('express');
const {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { authenticate, optionalAuth } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { upload } = require('../services/uploadService');

const router = express.Router();

router.get('/', optionalAuth, getProperties);
router.get('/:id', optionalAuth, getPropertyById);

router.post(
  '/',
  authenticate,
  authorizeRoles('OWNER', 'ADMIN'),
  upload.fields([
    { name: 'house_img', maxCount: 1 },
    { name: 'room_img', maxCount: 6 },
  ]),
  createProperty
);

router.put('/:id', authenticate, authorizeRoles('OWNER', 'ADMIN'), updateProperty);
router.delete('/:id', authenticate, authorizeRoles('OWNER', 'ADMIN'), deleteProperty);

module.exports = router;
