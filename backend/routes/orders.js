const router = require('express').Router();
const controller = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/',auth,controller.createOrder);

module.exports = router;