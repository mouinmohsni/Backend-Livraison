const mongoose = require('mongoose');


let pointSchema = new Schema({
    type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point'
    },
    coordinates: {
        type: [Number], // Format [longitude, latitude]
        required: true
    }
});

module.exports = pointSchema; // On exporte le schéma, pas le modèle !

