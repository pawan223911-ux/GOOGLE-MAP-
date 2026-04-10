const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Location = require('../models/location');

// Save or update current location
router.post('/', auth, async (req, res) => {
  const { lat, lng, placeName, isLive } = req.body;
  try {
    let location = await Location.findOne({ userId: req.user.id, isLive: true });
    if (location) {
      location.lat = lat;
      location.lng = lng;
      location.placeName = placeName;
      await location.save();
    } else {
      location = new Location({ userId: req.user.id, lat, lng, placeName, isLive });
      await location.save();
    }
    res.json(location);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get user's latest location
router.get('/me', auth, async (req, res) => {
  try {
    const location = await Location.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(location);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get all live locations (for admin dashboard)
router.get('/live', async (req, res) => {
  try {
    const liveLocations = await Location.find({ isLive: true }).populate('userId', 'name email');
    res.json(liveLocations);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;