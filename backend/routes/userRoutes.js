// const express = require('express');
// const { 
//   getProfile, 
//   updateProfile, 
//   getUserApplications,
//   updateSkills 
// } = require('../controllers/userController');
// const { protect } = require('../middleware/authMiddleware');

// const router = express.Router();

// router.get('/profile', protect, getProfile);
// router.put('/profile', protect, updateProfile);
// router.get('/applications', protect, getUserApplications);
// router.put('/skills', protect, updateSkills);

// module.exports = router;

const express = require('express');
const {
  getProfile,
  updateProfile,
  getUserApplications,
  updateSkills,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

const router = express.Router();

// ── User routes ──────────────────────────────────────────────
router.get('/profile',      protect, getProfile);
router.put('/profile',      protect, updateProfile);
router.get('/applications', protect, getUserApplications);
router.put('/skills',       protect, updateSkills);

// ── Admin routes ─────────────────────────────────────────────
router.get('/admin/stats', protect, checkRole('admin'), async (req, res) => {
  try {
    const [totalUsers, totalJobs, totalApplications] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);
    res.json({ success: true, stats: { totalUsers, totalJobs, totalApplications } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/admin/all', protect, checkRole('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/admin/:id/role', protect, checkRole('admin'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/admin/:id', protect, checkRole('admin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;