// /src/models/User.model.js

const mongoose = require('mongoose');
const { Schema } = mongoose;
const bcrypt = require('bcrypt');
const pointSchema = require('./pointSchema.model.js');

/**
 * Schéma Mongoose pour les utilisateurs.
 * Ce schéma définit la structure des documents utilisateur dans la collection 'users'.
 * Il inclut des champs pour l'identification, l'authentification, les rôles, et la localisation.
 *
 * @typedef {object} User
 * @property {string} username - Nom d'utilisateur unique.
 * @property {string} tel - Numéro de téléphone unique.
 * @property {string} email - Adresse e-mail unique.
 * @property {string} password - Mot de passe haché.
 * @property {string} role - Rôle de l'utilisateur ('admin', 'chauffeur', 'client', 'destinataire').
 * @property {mongoose.Types.ObjectId | null} assignedVehicle - Véhicule attitré au chauffeur.
 * @property {object} address - Adresse postale de l'utilisateur.
 * @property {string} address.street - Rue.
 * @property {string} address.city - Ville.
 * @property {string} address.postalCode - Code postal.
 * @property {string} address.country - Pays.
 * @property {object} location - Coordonnées géospatiales.
 * @property {string} location.type - Type GeoJSON (toujours 'Point').
 * @property {number[]} location.coordinates - Tableau [longitude, latitude].
 *
 * @property {string} confirmPassword - Champ virtuel pour la confirmation du mot de passe (non stocké).
 */
const UserSchema = new Schema({
    username: { type: String, required: true, unique: true },
    tel: { type: String, required: true, unique: true },
    email: {
        type: String,
        required: [true, "L'adresse e-mail est obligatoire."],
        unique: true,
        lowercase: true,
        validate: {
            validator: function(v) {
                return /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/.test(v);
            },
            message: props => `${props.value} n'est pas une adresse e-mail valide !`
        }
    },
    password: {
        type: String,
        required: [true, "Le mot de passe est obligatoire."],
        minlength: [8, "Le mot de passe doit contenir au moins 8 caractères."]
    },
    role: {
        type: String,
        required: true,
        enum: ['admin', 'chauffeur', 'client', 'destinataire']
    },
    assignedVehicle: {
        type: Schema.Types.ObjectId,
        ref: 'Vehicle',
        default: null
    },
    address: {
        street: { type: String },
        city: { type: String },
        postalCode: { type: String },
        country: { type: String }
    },
    location: {
        type: pointSchema,
    }
}, { timestamps: true });

// Crée un index géospatial pour optimiser les requêtes de localisation.
UserSchema.index({ location: '2dsphere' });

// Crée un champ virtuel `confirmPassword` qui n'est pas stocké en base de données.
UserSchema.virtual('confirmPassword')
    .get( function() { return this._confirmPassword; } )
    .set( function(value) { this._confirmPassword = value; } );

// Middleware pre-validation pour vérifier que les mots de passe correspondent.
UserSchema.pre('validate', function(next) {
    // Le JSDoc en haut du fichier devrait aider l'IDE à résoudre 'this.confirmPassword'.
    if (this.isNew && this.password !== this.confirmPassword) {
        this.invalidate('confirmPassword', 'Les mots de passe ne correspondent pas.');
    }
    next();
});

// Middleware pre-sauvegarde pour hacher le mot de passe automatiquement.
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

const User = mongoose.model('User', UserSchema);
module.exports  = User;
