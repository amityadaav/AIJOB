const Resume = require('../models/Resume');
const resumeParser = require('../services/resumeParser');
const path = require('path');
const fs = require('fs');

// @desc    Upload resume
// @route   POST /api/resumes/upload
// @access  Private
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    // Parse resume
    const parsedData = await resumeParser.parseResume(req.file.path, req.file.mimetype);

    // Create resume record
    const resume = await Resume.create({
      user: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype.includes('pdf') ? 'pdf' : 'docx',
      parsedData,
    });

    // If this is the first resume, make it primary
    const userResumes = await Resume.find({ user: req.user.id });
    if (userResumes.length === 1) {
      resume.isPrimary = true;
      await resume.save();
    }

    res.status(201).json({
      success: true,
      resume,
      parsedData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's resumes
// @route   GET /api/resumes
// @access  Private
const getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user.id }).sort('-createdAt');
    res.status(200).json({ success: true, resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single resume
// @route   GET /api/resumes/:id
// @access  Private
const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
    
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.status(200).json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
    
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Delete file from storage
    if (fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    await resume.deleteOne();
    res.status(200).json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Set primary resume
// @route   PUT /api/resumes/:id/primary
// @access  Private
const setPrimaryResume = async (req, res) => {
  try {
    // Remove primary from all user's resumes
    await Resume.updateMany(
      { user: req.user.id },
      { isPrimary: false }
    );

    // Set new primary
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { isPrimary: true },
      { new: true }
    );

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.status(200).json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  uploadResume,
  getUserResumes,
  getResumeById,
  deleteResume,
  setPrimaryResume,
};