// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const users = [
  {
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin',
    phone: '+216 12 345 678'
  },
  {
    name: 'John Doe',
    email: 'user@example.com',
    password: 'password123',
    role: 'user',
    phone: '+216 98 765 432'
  }
];

const products = [
  {
    name: 'MacBook Pro 16"',
    description: 'Ordinateur portable professionnel avec puce M3 Max, 32GB RAM, 1TB SSD',
    price: 3499.99,
    category: 'Ordinateur',
    brand: 'Apple',
    stock: 15,
    tags: ['laptop', 'apple', 'professionnel']
  },
  {
    name: 'iPhone 15 Pro Max',
    description: 'Smartphone haut de gamme avec puce A17 Pro et caméra 48MP',
    price: 1399.99,
    category: 'Téléphone',
    brand: 'Apple',
    stock: 50,
    tags: ['smartphone', 'apple', '5G']
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Casque sans fil à réduction de bruit active premium',
    price: 399.99,
    category: 'Audio',
    brand: 'Sony',
    stock: 30,
    tags: ['casque', 'bluetooth', 'noise-cancelling']
  },
  {
    name: 'Dell XPS 15',
    description: 'Laptop professionnel avec écran OLED 4K',
    price: 1899.99,
    category: 'Ordinateur',
    brand: 'Dell',
    stock: 20,
    tags: ['laptop', 'dell', 'oled']
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Smartphone Android flagship avec S Pen',
    price: 1299.99,
    category: 'Téléphone',
    brand: 'Samsung',
    stock: 40,
    tags: ['smartphone', 'samsung', 'android']
  }
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Démarrage du seeding...\n');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB Atlas\n');

    console.log('🗑️  Nettoyage des collections...');
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Collections nettoyées\n');

    console.log('👤 Création des utilisateurs...');
    const createdUsers = await User.create(users);
    console.log(`✅ ${createdUsers.length} utilisateurs créés\n`);

    console.log('📦 Création des produits...');
    const createdProducts = await Product.create(products);
    console.log(`✅ ${createdProducts.length} produits créés\n`);

    console.log('═══════════════════════════════════════');
    console.log('✅ Seeding terminé avec succès!');
    console.log('═══════════════════════════════════════\n');
    console.log('🔑 Comptes de test:');
    console.log('   Admin: admin@test.com / admin123');
    console.log('   User:  user@example.com / password123\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();