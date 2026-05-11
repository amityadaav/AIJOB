const express = require('express');
const {
  getJobApplications,
  updateApplicationStatus,
  getRecruiterStats,
} = require('../controllers/recruiterController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(protect);
router.use(checkRole('recruiter'));

router.get('/applications', getJobApplications);
router.put('/applications/:id/status', updateApplicationStatus);
router.get('/stats', getRecruiterStats);

module.exports = router;