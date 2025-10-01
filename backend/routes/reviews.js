const express = require('express');
const { check, validationResult } = require('express-validator');
const Review = require('../models/Review');
const College = require('../models/College');
const router = express.Router();

// @route   GET /api/reviews
// @desc    Get all reviews with optional college filter
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { college } = req.query;
    const query = {};
    
    if (college) {
      query.college = college;
    }
    
    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .populate('college', 'name');
      
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/reviews
// @desc    Add a new review
// @access  Public (in a real app, this would be protected)
router.post(
  '/',
  [
    check('college', 'College ID is required').not().isEmpty(),
    check('user', 'User name is required').not().isEmpty(),
    check('rating', 'Please include a rating between 1 and 5').isInt({ min: 1, max: 5 }),
    check('comment', 'Please include a comment').not().isEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Check if college exists
      const college = await College.findById(req.body.college);
      if (!college) {
        return res.status(404).json({ error: 'College not found' });
      }

      // Check if user already reviewed this college
      const existingReview = await Review.findOne({
        college: req.body.college,
        user: req.body.user
      });

      if (existingReview) {
        return res.status(400).json({ error: 'You have already reviewed this college' });
      }

      const newReview = new Review({
        college: req.body.college,
        user: req.body.user,
        rating: req.body.rating,
        comment: req.body.comment
      });

      const review = await newReview.save();
      
      // Populate college name in response
      await review.populate('college', 'name');
      
      res.status(201).json(review);
    } catch (err) {
      console.error(err);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ error: 'College not found' });
      }
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// @route   GET /api/reviews/college/:collegeId
// @desc    Get reviews for a specific college
// @access  Public
router.get('/college/:collegeId', async (req, res) => {
  try {
    const reviews = await Review.find({ college: req.params.collegeId })
      .sort({ createdAt: -1 });
      
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
