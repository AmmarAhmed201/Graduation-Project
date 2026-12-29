const router = require('express').Router();
const { lines } = require('../controllers/lines');
const { adminOnly } = require('../middlewares/authorization');

// Only admins can create lines
router.post('/line', adminOnly, lines);

module.exports = router;
