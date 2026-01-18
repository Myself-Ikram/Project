const mongoose = require('mongoose');

// Define the City schema first
const citySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
});

// Define the State schema, which includes the array of cities
const stateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    cities: [citySchema], // Array of city objects
}, { timestamps: true });


module.exports = mongoose.model('State', stateSchema);
