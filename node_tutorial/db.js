const mongoose = require('mongoose');

const mongoURL = 'mongodb://localhost:27017/hotels';

// No options needed anymore
mongoose.connect(mongoURL);

const db = mongoose.connection;


//Event listeners

db.on('connected', () => {
    console.log('Connected to MongoDB Server');
});

db.on('error', (err) => {
    console.log('MongoDB connection error:', err);
});

db.on('disconnected', () => {
    console.log('MongoDB Disconnected');
});

module.exports = db;