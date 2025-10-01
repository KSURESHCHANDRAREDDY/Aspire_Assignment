require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const College = require('../models/College');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/college-dashboard';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    const dataPath = path.join(__dirname, 'colleges.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const colleges = JSON.parse(raw);

    // Clear existing
    await College.deleteMany({});
    console.log('Cleared colleges collection');

    // Insert
    await College.insertMany(colleges);
    console.log(`Inserted ${colleges.length} colleges`);
    
    await mongoose.disconnect();
    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
