// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom du produit est requis'],
    trim: true,
    maxlength: [100, 'Le nom ne peut pas dépasser 100 caractères']
  },
  description: {
    type: String,
    required: [true, 'La description est requise'],
    maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères']
  },
  price: {
    type: Number,
    required: [true, 'Le prix est requis'],
    min: [0, 'Le prix ne peut pas être négatif']
  },
  category: {
    type: String,
    required: [true, 'La catégorie est requise'],
    enum: {
      values: ['Électronique', 'Téléphone', 'Audio', 'Ordinateur', 'Accessoire', 'Autre'],
      message: '{VALUE} n\'est pas une catégorie valide'
    }
  },
  brand: {
    type: String,
    trim: true
  },
  stock: {
    type: Number,
    required: [true, 'Le stock est requis'],
    min: [0, 'Le stock ne peut pas être négatif'],
    default: 0
  },
  images: [{
    url: String,
    alt: String
  }],
  specifications: {
    type: Map,
    of: String
  },
  rating: {
    average: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  discount: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    startDate: Date,
    endDate: Date
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual pour calculer le prix avec réduction
productSchema.virtual('finalPrice').get(function() {
  if (this.discount && this.discount.percentage > 0) {
    const discountAmount = (this.price * this.discount.percentage) / 100;
    return this.price - discountAmount;
  }
  return this.price;
});

// Virtual pour vérifier si le produit est en stock
productSchema.virtual('inStock').get(function() {
  return this.stock > 0;
});

// Méthode pour mettre à jour le stock
productSchema.methods.updateStock = function(quantity) {
  this.stock += quantity;
  if (this.stock < 0) {
    this.stock = 0;
  }
  this.isAvailable = this.stock > 0;
  return this.save();
};

// Méthode pour ajouter une note
productSchema.methods.addRating = function(newRating) {
  const totalRating = (this.rating.average * this.rating.count) + newRating;
  this.rating.count += 1;
  this.rating.average = totalRating / this.rating.count;
  return this.save();
};

// Index pour les recherches
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ 'rating.average': -1 });

// Middleware pour mettre à jour la disponibilité avant sauvegarde
productSchema.pre('save', function(next) {
  this.isAvailable = this.stock > 0;
  next();
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;