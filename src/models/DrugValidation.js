const mongoose = require('mongoose');

const drugSchema = new mongoose.Schema({
    drugName: {
        type: String,
        required: true
    },
    drugType: {
        type: String,
        required: true
    },
    drugCode: {
        type: Number,
        required: true
    },
    manufactureDate: {
        type: Date,
        required: true
    },
    expiringDate: {
        type: Date,
        require: true
    },
    manufacturer: {
        type: String,
        required: true
    }

})

const Drug = mongoose.model('Drug', drugSchema)

module.exports = Drug