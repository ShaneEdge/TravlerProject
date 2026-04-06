const request = require('request');
const apiOptions = {
    server: 'http://localhost:3000'
};

/* GET travel view */
const travel = (req, res) => {
    const path = '/api/trips';
    const requestOptions = {
        url: `${apiOptions.server}${path}`,
        method: 'GET',
        json: {},
        qs: {}
    };

    request(requestOptions, (err, response, body) => {
        if (err) {
            console.error(err);
        } else if (response.statusCode === 200) {
            // Render the page using the data returned from your API
            res.render('travel', { title: 'Travlr Getaways', trips: body });
        } else {
            console.log(response.statusCode);
        }
    });
};

module.exports = {
    travel
};