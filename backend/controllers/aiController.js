const openaiService = require('../services/openaiService');
const jobMatcher = require('../services/jobMatcher');
const Job = require('../models/Job');
const Resume = require('../models/Resume');

// @desc    Analyze resume with AI
// @route   POST /api/ai/analyze-resume
// @access  Private
const analyzeResume = async (req, res) => {
  try {
    const { resumeId } = req.body;
    
    const resume = await Resume.findOne({ _id: resumeId, user: req.user.id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const analysis = await openaiService.analyzeResume(resume.parsedData);
    
    res.status(200).json({ success: true, analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Find matching jobs for resume
// @route   POST /api/ai/match-jobs
// @access  Private
const matchJobs = async (req, res) => {
  try {
    const { resumeId, limit = 10 } = req.body;
    
    const resume = await Resume.findOne({ _id: resumeId, user: req.user.id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const jobs = await Job.find({ status: 'active' }).limit(50);
    const matches = await jobMatcher.findMatchingJobs(resume.parsedData, jobs);
    
    const topMatches = matches.slice(0, limit);
    
    res.status(200).json({ success: true, matches: topMatches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get job fit score
// @route   POST /api/ai/job-fit
// @access  Private
const getJobFitScore = async (req, res) => {
  try {
    const { resumeId, jobId } = req.body;
    
    const resume = await Resume.findOne({ _id: resumeId, user: req.user.id });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const fitScore = await jobMatcher.calculateFitScore(resume.parsedData, job);
    
    res.status(200).json({ success: true, fitScore });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Improve resume content
// @route   POST /api/ai/improve-resume
// @access  Private
const improveResume = async (req, res) => {
  try {
    const { content, section } = req.body;
    
    const improved = await openaiService.improveResumeContent(content, section);
    
    res.status(200).json({ success: true, improved });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Generate job description
// @route   POST /api/ai/generate-job-description
// @access  Private/Recruiter
const generateJobDescription = async (req, res) => {
  try {
    const { title, company, requirements } = req.body;
    
    const description = await openaiService.generateJobDescription(title, company, requirements);
    
    res.status(200).json({ success: true, description });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  analyzeResume,
  matchJobs,
  getJobFitScore,
  improveResume,
  generateJobDescription,
};