const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

/* GET list of trips */
router
    .route('/trips')
    .get(ctrlTrips.tripsList);

/* GET a specific trip by its code */
router
    .route('/trips/:tripCode')
    .get(ctrlTrips.tripsFindByCode);

module.exports = router;