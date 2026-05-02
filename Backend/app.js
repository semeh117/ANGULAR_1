const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Connexion à la base de données
connectDB();

// Middlewares
app.use(cors());
// 👉 CORRECTION ICI : Ajout de la limite de 50 Mo
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Route de test
app.get('/', (req, res) => {
    res.send("Bienvenue sur l'API de Gestion de Bibliothèque");
});

const PORT = process.env.PORT || 3000;

// Importer les routes
const authRoutes = require('./routes/auth.routes');
const auteurRoutes = require('./routes/auteur.routes');
const livreRoutes = require('./routes/livre.routes');

// Utiliser les routes
app.use('/api/auth', authRoutes);
app.use('/api/auteurs', auteurRoutes);
app.use('/api/livres', livreRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});