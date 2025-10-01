const express = require('express');
const College = require('../models/College');
const router = express.Router();

// @route   GET /api/colleges
// @desc    Get all colleges with filtering, searching, and sorting
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { location, course, minFee, maxFee, search, sort } = req.query;
    
    // Build query object
    const query = {};
    
    if (location) {
      query.location = location;
    }
    
    if (course) {
      query.course = course;
    }
    
    if (minFee || maxFee) {
      query.fee = {};
      if (minFee) query.fee.$gte = Number(minFee);
      if (maxFee) query.fee.$lte = Number(maxFee);
    }
    
    // Text search
    if (search) {
      query.$text = { $search: search };
    }
    
    // Build sort object
    let sortBy = {};
    if (sort === 'fee-asc') {
      sortBy = { fee: 1 };
    } else if (sort === 'fee-desc') {
      sortBy = { fee: -1 };
    } else if (sort === 'rating-desc') {
      sortBy = { rating: -1 };
    } else {
      sortBy = { name: 1 }; // Default sort by name
    }
    
    const colleges = await College.find(query).sort(sortBy);
    
    res.json(colleges);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/colleges/:id
// @desc    Get single college by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    
    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }
    
    res.json(college);
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ error: 'College not found' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
