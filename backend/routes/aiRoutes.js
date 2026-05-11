const express = require('express');
const {
  analyzeResume,
  matchJobs,
  getJobFitScore,
  improveResume,
  generateJobDescription,
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(protect);

router.post('/analyze-resume', analyzeResume);
router.post('/match-jobs', matchJobs);
router.post('/job-fit', getJobFitScore);
router.post('/improve-resume', improveResume);
router.post('/generate-job-description', checkRole('recruiter'), generateJobDescription);

module.exports = router;