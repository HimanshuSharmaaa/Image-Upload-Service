const mongoose = require('mongoose');
const config = require('../config/config');

async function connectToDb(){
    await mongoose.connect(config.mongoDBConnectingString);
    console.log('Successfully connected to db.');
}

module.exports = connectToDb;