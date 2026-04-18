const express = require('express');
const auth = require('../middleware/auth');
const ServiceRequest = require('../models/ServiceRequest');
const Category = require('../models/Category');
const router = express.Router();

// Get all requests (admin) or user's requests
router.get('/', auth, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const requests = await ServiceRequest.find(query).populate('category user assignedTo', 'name email');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create request
router.post('/', auth, async (req, res) => {
  try {
    const request = new ServiceRequest({ ...req.body, user: req.user._id });
    await request.save();
    await request.populate('category user');
    res.json(request);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update request status (staff/admin)
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role === 'citizen') return res.status(403).json({ msg: 'Access denied' });
    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('category user assignedTo');
    res.json(request);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

