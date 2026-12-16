const express = require('express');
const { toggleFavorite, getMyFavorites } = require('../controllers/favoriteController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authenticate, getMyFavorites);
router.post('/:propertyId', authenticate, toggleFavorite);

module.exports = router;
