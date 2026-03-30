const fs = require('fs');

// Read the trips data from the JSON file synchronously
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel view */
const travel = (req, res) => {
    res.render('travel', { title: 'Travlr Getaways', trips: trips });
};

module.exports = {
    travel
};