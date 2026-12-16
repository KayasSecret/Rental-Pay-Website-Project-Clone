const express = require('express');
const {
  getStats,
  getAllUsers,
  updateUserRole,
  getAllProperties,
  updatePropertyStatus,
} = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('ADMIN'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.patch('/users/:id/role', updateUserRole);
router.get('/properties', getAllProperties);
router.patch('/properties/:id/status', updatePropertyStatus);

module.exports = router;
