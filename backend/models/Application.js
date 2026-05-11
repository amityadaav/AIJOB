const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  resume: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resume',
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'],
    default: 'pending',
  },
  matchScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },
  recruiterNotes: {
    type: String,
  },
  appliedDate: {
    type: Date,
    default: Date.now,
  },
  reviewedDate: {
    type: Date,
  },
  interviewDate: {
    type: Date,
  },
  interviewLocation: {
    type: String,
  },
  feedback: {
    type: String,
  },
}, {
  timestamps: true,
});

// Ensure one application per user per job
applicationSchema.index({ job: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);