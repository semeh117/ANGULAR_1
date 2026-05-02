const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model'); 
const router = express.Router();

const SECRET_KEY = "MON_SECRET_TRES_SECURISE"; // Clé secrète pour le token

// 1. Route pour INSCRIRE le bibliothécaire (à utiliser une seule fois avec Postman par exemple)
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); // Cryptage du mot de passe
    
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();
    
    res.status(201).json({ message: "Bibliothécaire créé avec succès !" });
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la création." });
  }
});

// 2. Route pour se CONNECTER
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // On cherche l'utilisateur
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Email ou mot de passe incorrect." });

    // On vérifie le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Email ou mot de passe incorrect." });

    // On génère le Token (valable 24h)
    const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '24h' });
    
    res.status(200).json({ token: token, message: "Connexion réussie !" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur." });
  }
});

module.exports = router;