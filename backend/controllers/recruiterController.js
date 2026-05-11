const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// @desc    Get applications for recruiter's jobs
// @route   GET /api/recruiter/applications
// @access  Private/Recruiter
const getJobApplications = async (req, res) => {
  try {
    const { jobId, status } = req.query;
    
    const query = {};
    
    if (jobId) {
      const job = await Job.findOne({ _id: jobId, recruiter: req.user.id });
      if (!job) {
        return res.status(404).json({ success: false, message: 'Job not found' });
      }
      query.job = jobId;
    } else {
      const jobs = await Job.find({ recruiter: req.user.id }).select('_id');
      query.job = { $in: jobs.map(j => j._id) };
    }
    
    if (status) {
      query.status = status;
    }
    
    const applications = await Application.find(query)
      .populate('job', 'title company location')
      .populate('user', 'name email phone')
      .populate('resume', 'fileName parsedData')
      .sort('-appliedDate');
    
    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update application status
// @route   PUT /api/recruiter/applications/:id/status
// @access  Private/Recruiter
const updateApplicationStatus = async (req, res) => {
  try {
    const { status, recruiterNotes, interviewDate } = req.body;
    
    const application = await Application.findById(req.params.id)
      .populate('job', 'recruiter');
    
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    
    // Check if recruiter owns the job
    if (application.job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    
    application.status = status || application.status;
    if (recruiterNotes) application.recruiterNotes = recruiterNotes;
    if (interviewDate) application.interviewDate = interviewDate;
    if (status === 'reviewed') application.reviewedDate = Date.now();
    
    await application.save();
    
    res.status(200).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get recruiter stats
// @route   GET /api/recruiter/stats
// @access  Private/Recruiter
const getRecruiterStats = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user.id });
    const jobIds = jobs.map(j => j._id);
    
    const totalJobs = jobs.length;
    const activeJobs = jobs.filter(j => j.status === 'active').length;
    const totalApplications = await Application.countDocuments({ job: { $in: jobIds } });
    const totalViews = jobs.reduce((sum, job) => sum + job.views, 0);
    
    const applicationsByStatus = await Application.aggregate([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    res.status(200).json({
      success: true,
      stats: {
        totalJobs,
        activeJobs,
        totalApplications,
        totalViews,
        applicationsByStatus,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getJobApplications,
  updateApplicationStatus,
  getRecruiterStats,
};