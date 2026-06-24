const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.post('/', contactController.sendMessage);
router.get('/messages', contactController.getMessages);

module.exports = router;
