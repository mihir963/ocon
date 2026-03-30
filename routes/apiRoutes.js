const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');

// Example API routes (to be updated once data is provided)
router.get('/data', dataController.getData);
router.post('/data', dataController.addData);

module.exports = router;
