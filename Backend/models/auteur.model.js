const mongoose = require('mongoose');

const auteurSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, default: '' },
    biographie: { type: String },
    dateNaissance: { type: Date },
    nationalite: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Auteur', auteurSchema);