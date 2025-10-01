const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  college: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'College',
    required: true
  },
  user: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate favorites
favoriteSchema.index({ college: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
