import { useState } from 'react';

import './JobCard.css';

import {
  timeSince,
  formatSalary,
} from '../../utils/helpers';

import {
  jobsAPI,
} from '../../api/endpoints';

const BookmarkIcon = ({ filled }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
);

const JobCard = ({
  job,
  index = 0,
  appliedIds = [],
  onApplied,
}) => {
  const [applying, setApplying] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  // Check if already applied
  const isApplied =
    appliedIds.includes(job._id);

  // Apply Job
  const handleApply = async (e) => {
    e.stopPropagation();

    if (isApplied) return;

    setApplying(true);

    try {
      await jobsAPI.applyForJob(
        job._id,
        {
          coverLetter: '',
        }
      );

      if (onApplied) {
        onApplied(job._id);
      }
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          'Failed to apply'
      );
    } finally {
      setApplying(false);
    }
  };

  return (
    <div
      className="job-card"
      style={{
        animationDelay: `${
          index * 0.06
        }s`,
      }}
    >
      {/* Top */}
      <div className="job-card-top">
        <div className="job-card-logo">
          💼
        </div>

        <div className="job-card-title-wrap">
          <div className="job-card-title">
            {job.title}
          </div>

          <div className="job-card-company">
            {job.company}
          </div>
        </div>

        {/* Bookmark */}
        <button
          className={`job-card-bookmark${
            saved ? ' saved' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation();

            setSaved((prev) => !prev);
          }}
        >
          <BookmarkIcon
            filled={saved}
          />
        </button>
      </div>

      {/* Tags */}
      <div className="job-card-tags">
        <span className="job-tag highlight">
          {job.type || 'Full-time'}
        </span>

        <span className="job-tag">
          📍 {job.location}
        </span>

        {job.experience && (
          <span className="job-tag">
            {job.experience}
          </span>
        )}

        {(job.salaryMin ||
          job.salaryMax) && (
          <span className="job-tag">
            💰{' '}
            {formatSalary(
              job.salaryMin,
              job.salaryMax,
              'INR'
            )}
          </span>
        )}
      </div>

      {/* Description */}
      {job.description && (
        <div className="job-card-desc">
          {job.description}
        </div>
      )}

      {/* Skills */}
      {job.skills?.length > 0 && (
        <div className="job-card-tags">
          {job.skills
            .slice(0, 4)
            .map((skill) => (
              <span
                className="job-tag"
                key={skill}
              >
                {skill}
              </span>
            ))}

          {job.skills.length > 4 && (
            <span className="job-tag">
              +
              {job.skills.length -
                4}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="job-card-footer">
        <span className="job-card-meta">
          🕐{' '}
          {timeSince(
            job.createdAt
          )}
        </span>

        <button
          className={`apply-btn${
            isApplied
              ? ' applied'
              : ''
          }`}
          onClick={handleApply}
          disabled={
            applying || isApplied
          }
        >
          {applying
            ? 'Applying...'
            : isApplied
            ? '✓ Applied'
            : 'Apply Now'}
        </button>
      </div>
    </div>
  );
};

export default JobCard;