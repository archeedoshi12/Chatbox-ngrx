const express = require('express');
const router = express.Router();
const controller = require('../controller/calculateRoute');

router.post('/',controller.calculateRoute);

module.exports = router;