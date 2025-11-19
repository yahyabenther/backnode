// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();


// Import des routes
const userRoutes = require('./routes/user-routes');
const productRoutes = require('./routes/product-routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Middleware de logging
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Route principale
app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: 'API fonctionnelle avec MongoDB Atlas !',
    version: '1.0.0',
    database: 'MongoDB Atlas',
    endpoints: {
      users: {
        login: 'POST /api/users/login',
        register: 'POST /api/users/register',
        getAll: 'GET /api/users',
        getById: 'GET /api/users/:id',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id'
      },
      products: {
        getAll: 'GET /api/products',
        getById: 'GET /api/products/:id',
        create: 'POST /api/products',
        update: 'PUT /api/products/:id',
        delete: 'DELETE /api/products/:id',
        search: 'GET /api/products/search?query=...',
        categories: 'GET /api/products/categories',
        updateStock: 'PATCH /api/products/:id/stock'
      }
    }
  });
});

// Utilisation des routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Route de test de connexion DB
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'Connectée ✅' : 'Déconnectée ❌';
  
  res.json({
    success: true,
    server: 'En ligne ✅',
    database: dbStatus,
    databaseName: mongoose.connection.name || 'N/A',
    timestamp: new Date().toISOString()
  });
});

// Route 404
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route non trouvée',
    path: req.path
  });
});

// Gestion des erreurs globale
app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);
  res.status(err.status || 500).json({ 
    success: false, 
    message: err.message || 'Erreur serveur',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Connexion à MongoDB Atlas et démarrage du serveur
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║                                                       ║');
    console.log('║  ✅ Connecté à MongoDB Atlas avec succès!            ║');
    console.log('║                                                       ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`📊 Base de données: ${mongoose.connection.name}`);
    console.log(`🌍 Cluster: ${mongoose.connection.host}`);
    console.log('');
    
    // Démarrer le serveur après connexion réussie
    app.listen(PORT, () => {
      console.log('╔═══════════════════════════════════════════════════════╗');
      console.log('║                                                       ║');
      console.log(`║  🚀 Serveur démarré sur http://localhost:${PORT}      ║`);
      console.log('║                                                       ║');
      console.log('╚═══════════════════════════════════════════════════════╝');
      console.log('');
      console.log('📌 Endpoints API:');
      console.log(`   👤 Users:    http://localhost:${PORT}/api/users`);
      console.log(`   📦 Products: http://localhost:${PORT}/api/products`);
      console.log(`   💚 Health:   http://localhost:${PORT}/api/health`);
      console.log('');
      console.log('📝 Documentation complète: http://localhost:3000/');
      console.log('');
    });
  })
  .catch((error) => {
    console.error('');
    console.error('╔═══════════════════════════════════════════════════════╗');
    console.error('║                                                       ║');
    console.error('║  ❌ ERREUR DE CONNEXION MONGODB ATLAS                ║');
    console.error('║                                                       ║');
    console.error('╚═══════════════════════════════════════════════════════╝');
    console.error('');
    console.error('💡 Vérifiez:');
    console.error('   1. Votre connexion internet');
    console.error('   2. L\'URL de connexion dans le fichier .env');
    console.error('   3. Le mot de passe et nom d\'utilisateur');
    console.error('   4. Les adresses IP autorisées sur MongoDB Atlas');
    console.error('');
    console.error('📄 Erreur complète:', error.message);
    console.error('');
    process.exit(1);
  });

// Gestion des événements MongoDB
mongoose.connection.on('connected', () => {
  console.log('📡 Mongoose connecté à MongoDB Atlas');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Erreur Mongoose:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('📴 Mongoose déconnecté');
});

// Fermeture propre
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('');
  console.log('🔒 Connexion MongoDB fermée - Application arrêtée');
  process.exit(0);
});