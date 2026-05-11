// const Job = require('../models/Job');
// const Application = require('../models/Application');

// // @desc    Get all jobs
// // @route   GET /api/jobs
// // @access  Public
// const getJobs = async (req, res) => {
//   try {
//     const { 
//       search, 
//       location, 
//       type, 
//       experience,
//       minSalary,
//       maxSalary,
//       page = 1, 
//       limit = 10 
//     } = req.query;

//     const query = { status: 'active' };

//     if (search) {
//       query.$text = { $search: search };
//     }

//     if (location) {
//       query.location = { $regex: location, $options: 'i' };
//     }

//     if (type) {
//       query.type = type;
//     }

//     if (experience) {
//       query.experience = experience;
//     }

//     if (minSalary || maxSalary) {
//       query.salary = {};
//       if (minSalary) query.salary.min = { $gte: parseInt(minSalary) };
//       if (maxSalary) query.salary.max = { $lte: parseInt(maxSalary) };
//     }

//     const jobs = await Job.find(query)
//       .populate('recruiter', 'name email')
//       .sort('-postedDate')
//       .limit(limit * 1)
//       .skip((page - 1) * limit);

//     const total = await Job.countDocuments(query);

//     res.status(200).json({
//       success: true,
//       jobs,
//       totalPages: Math.ceil(total / limit),
//       currentPage: page,
//       total,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc    Get single job
// // @route   GET /api/jobs/:id
// // @access  Public
// const getJobById = async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id).populate('recruiter', 'name email');
    
//     if (!job) {
//       return res.status(404).json({ success: false, message: 'Job not found' });
//     }

//     // Increment views
//     job.views += 1;
//     await job.save();

//     res.status(200).json({ success: true, job });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc    Create job
// // @route   POST /api/jobs
// // @access  Private/Recruiter
// const createJob = async (req, res) => {
//   try {
//     req.body.recruiter = req.user.id;
//     const job = await Job.create(req.body);
//     res.status(201).json({ success: true, job });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc    Update job
// // @route   PUT /api/jobs/:id
// // @access  Private/Recruiter
// const updateJob = async (req, res) => {
//   try {
//     let job = await Job.findById(req.params.id);

//     if (!job) {
//       return res.status(404).json({ success: false, message: 'Job not found' });
//     }

//     // Check ownership
//     if (job.recruiter.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({ success: false, message: 'Not authorized' });
//     }

//     job = await Job.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });

//     res.status(200).json({ success: true, job });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc    Delete job
// // @route   DELETE /api/jobs/:id
// // @access  Private/Recruiter
// const deleteJob = async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id);

//     if (!job) {
//       return res.status(404).json({ success: false, message: 'Job not found' });
//     }

//     // Check ownership
//     if (job.recruiter.toString() !== req.user.id && req.user.role !== 'admin') {
//       return res.status(403).json({ success: false, message: 'Not authorized' });
//     }

//     await job.deleteOne();
//     res.status(200).json({ success: true, message: 'Job deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc    Get jobs by recruiter
// // @route   GET /api/jobs/recruiter/my-jobs
// // @access  Private/Recruiter
// const getRecruiterJobs = async (req, res) => {
//   try {
//     const jobs = await Job.find({ recruiter: req.user.id }).sort('-createdAt');
//     res.status(200).json({ success: true, jobs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// module.exports = {
//   getJobs,
//   getJobById,
//   createJob,
//   updateJob,
//   deleteJob,
//   getRecruiterJobs,
// };
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      type,
      experience,
      minSalary,
      maxSalary,
      page  = 1,
      limit = 10,
    } = req.query;

    // ✅ 'active' matches Job model enum — do NOT change to 'open'
    const query = { status: 'active' };

    if (search) {
      query.$text = { $search: search };
    }
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    if (type) {
      query.type = type;
    }
    if (experience) {
      query.experience = experience;
    }
    if (minSalary || maxSalary) {
      query.salary = {};
      if (minSalary) query['salary.min'] = { $gte: parseInt(minSalary) };
      if (maxSalary) query['salary.max'] = { $lte: parseInt(maxSalary) };
    }

    const jobs = await Job.find(query)
      .populate('recruiter', 'name email')
      .sort({ createdAt: -1 })          // ✅ latest posted first
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Job.countDocuments(query);

    res.status(200).json({
      success: true,
      jobs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('recruiter', 'name email');

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    job.views += 1;
    await job.save();

    res.status(200).json({ success: true, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create job
// @route   POST /api/jobs
// @access  Private/Recruiter
const createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      recruiter: req.user.id,   // ✅ always set from token, not body
      status: 'active',         // ✅ visible to users immediately
    });

    res.status(201).json({ success: true, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private/Recruiter
const updateJob = async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private/Recruiter
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await job.deleteOne();
    res.status(200).json({ success: true, message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get jobs by recruiter
// @route   GET /api/jobs/recruiter/my-jobs
// @access  Private/Recruiter
const getRecruiterJobs = async (req, res) => {
  try {
    // ✅ No status filter — recruiter sees all their jobs (active, draft, closed)
    const jobs = await Job.find({ recruiter: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
};