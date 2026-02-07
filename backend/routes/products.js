const router = require('express').Router();
const controller = require('../controllers/productController');
const auth = require('../middleware/auth');

router.post('/',auth,controller.createProduct);
router.get('/',controller.getProducts);

module.exports = router;