const express = require('express');
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');
const Application = require('../models/Application');
const Job = require('../models/Job');
const Resume = require('../models/Resume');
const jobMatcher = require('../services/jobMatcher');

const router = express.Router();

// Public routes — specific before wildcard
router.get('/', getJobs);
router.get('/recruiter/my-jobs', protect, checkRole('recruiter'), getRecruiterJobs);
router.get('/:id', getJobById);

// Protected mutations
router.post('/', protect, checkRole('recruiter', 'admin'), createJob);
router.put('/:id', protect, checkRole('recruiter', 'admin'), updateJob);
router.delete('/:id', protect, checkRole('recruiter', 'admin'), deleteJob);

// Apply to a job
router.post('/:id/apply', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const { resumeId } = req.body;
    const resume = await Resume.findOne({ _id: resumeId, user: req.user.id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: req.params.id,
      user: req.user.id,
    });
    if (existingApplication) {
      return res.status(400).json({ success: false, message: 'Already applied for this job' });
    }

    // Calculate match score
    const fitScore = await jobMatcher.calculateFitScore(resume.parsedData, job);

    const application = await Application.create({
      job: req.params.id,
      user: req.user.id,
      resume: resumeId,
      matchScore: fitScore.overall,
    });

    // Increment applications count
    job.applicationsCount += 1;
    await job.save();

    res.status(201).json({ success: true, application, fitScore });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all applications for a job (recruiter only)
router.get('/:id/applications', protect, checkRole('recruiter'), async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, recruiter: req.user.id });
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const applications = await Application.find({ job: req.params.id })
      .populate('user', 'name email phone')
      .populate('resume', 'fileName')
      .sort('-matchScore');

    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;