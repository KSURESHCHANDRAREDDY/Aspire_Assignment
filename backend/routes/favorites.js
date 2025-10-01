const express = require('express');
const { check, validationResult } = require('express-validator');
const Favorite = require('../models/Favorite');
const College = require('../models/College');

const router = express.Router();

// @route   GET /api/favorites
// @desc    Get favorites for a user
// @access  Public (would be protected with auth in real app)
router.get('/', async (req, res) => {
  try {
    const { user } = req.query;
    if (!user) {
      return res.status(400).json({ error: 'Missing required query param: user' });
    }

    const favorites = await Favorite.find({ user }).populate('college');
    res.json(favorites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/favorites
// @desc    Add a college to favorites for a user
// @access  Public
router.post(
  '/',
  [
    check('user', 'User is required').not().isEmpty(),
    check('college', 'College ID is required').not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { user, college } = req.body;

    try {
      // Validate college exists
      const foundCollege = await College.findById(college);
      if (!foundCollege) {
        return res.status(404).json({ error: 'College not found' });
      }

      // Ensure unique favorite per user/college
      const existing = await Favorite.findOne({ user, college });
      if (existing) {
        return res.status(409).json({ error: 'Already in favorites' });
      }

      const favorite = await Favorite.create({ user, college });
      await favorite.populate('college');
      res.status(201).json(favorite);
    } catch (err) {
      console.error(err);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ error: 'College not found' });
      }
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// @route   DELETE /api/favorites/:id
// @desc    Remove a favorite by favorite ID
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const fav = await Favorite.findById(req.params.id);
    if (!fav) {
      return res.status(404).json({ error: 'Favorite not found' });
    }

    await fav.deleteOne();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
