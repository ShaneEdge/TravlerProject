const mongoose = require('mongoose');
const dbURI = 'mongodb://127.0.0.1/travlr'; // Or your specific connection string

// Connection Logic
mongoose.connect(dbURI);

// Connection Events
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
    console.log(`Mongoose connection error: ${err}`);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Bring in your schemas/models
require('./trips');