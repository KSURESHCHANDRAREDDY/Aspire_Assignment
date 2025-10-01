const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    enum: ['Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi']
  },
  course: {
    type: String,
    required: true,
    enum: ['Computer Science', 'Electronics', 'MBA', 'MBBS', 'Mechanical', 'Civil']
  },
  fee: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/300x200?text=College+Image'
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add text index for search functionality
collegeSchema.index({ name: 'text', location: 'text', course: 'text' });

module.exports = mongoose.model('College', collegeSchema);
