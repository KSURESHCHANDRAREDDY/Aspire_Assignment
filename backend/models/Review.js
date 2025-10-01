const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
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
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate reviews from same user for same college
reviewSchema.index({ college: 1, user: 1 }, { unique: true });

// Static method to get average rating and save
reviewSchema.statics.getAverageRating = async function(collegeId) {
  const obj = await this.aggregate([
    {
      $match: { college: collegeId }
    },
    {
      $group: {
        _id: '$college',
        averageRating: { $avg: '$rating' }
      }
    }
  ]);

  try {
    await this.model('College').findByIdAndUpdate(collegeId, {
      rating: obj[0] ? Math.round(obj[0].averageRating * 10) / 10 : 0
    });
  } catch (err) {
    console.error(err);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', function() {
  this.constructor.getAverageRating(this.college);
});

// Call getAverageRating after remove
reviewSchema.post('remove', function() {
  this.constructor.getAverageRating(this.college);
});

module.exports = mongoose.model('Review', reviewSchema);
