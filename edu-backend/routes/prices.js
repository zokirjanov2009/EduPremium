const express = require('express');
const router = express.Router();
const { createPrice, getPrices } = require('../controllers/priceController');
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');

router.get('/', getPrices);
router.post('/', auth, roles(['admin']), createPrice);

module.exports = router;
