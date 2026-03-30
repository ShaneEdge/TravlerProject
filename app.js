const express = require('express');
const path = require('path');
const hbs = require('hbs');

// 1. Import routers
const indexRouter = require('./app_server/routes/index'); 
const travelRouter = require('./app_server/routes/travel');
require('./app_api/models/db');

const app = express();

// 2. View Engine Setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// 3. Register Partials (for header/footer)
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// 4. Set up Static Files 
app.use(express.static(path.join(__dirname, 'public')));

// 5. Wire up the Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
const apiRouter = require('./app_api/routes/index');
app.use('/api', apiRouter);

// 6. Export the app for bin/www
module.exports = app;