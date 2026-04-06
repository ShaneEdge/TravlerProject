const express = require('express');
const path = require('path');
const hbs = require('hbs');

// 1. Import the database and models FIRST
require('./app_api/models/db'); 

// 2. Now import the routers
const indexRouter = require('./app_server/routes/index'); 
const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

const app = express();

// 2. View Engine Setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// 3. Register Partials (for header/footer)
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// 4. Set up Static Files 
app.use(express.static(path.join(__dirname, 'public')));

// 5. Allow CORS (Cross-Origin Resource Sharing)
app.use('/api', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    next();
});

// 6. Wire up the Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// 7. Export the app for bin/www
module.exports = app;