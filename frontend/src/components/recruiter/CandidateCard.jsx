import { useState } from 'react';

import './CandidateCard.css';

import {
  getInitials,
  timeSince,
  getStatusColor,
} from '../../utils/helpers';

import {
  APPLICATION_STATUS,
} from '../../utils/constants';

import {
  applicationsAPI,
} from '../../api/endpoints';

const CandidateCard = ({
  application,
  index = 0,
  onUpdate,
}) => {
  const {
    _id,
    applicant,
    job,
    status,
    resume,
    createdAt,
    coverLetter,
  } = application;

  const [currentStatus, setCurrentStatus] =
    useState(status);

  const [saving, setSaving] =
    useState(false);

  // Update Status
  const handleStatusChange = async (
    newStatus
  ) => {
    setSaving(true);

    try {
      await applicationsAPI.updateApplicationStatus(
        _id,
        newStatus
      );

      setCurrentStatus(newStatus);

      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          'Failed to update status'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="candidate-card"
      style={{
        animationDelay: `${
          index * 0.05
        }s`,
      }}
    >
      {/* Header */}
      <div className="candidate-header">
        <div className="candidate-avatar">
          {getInitials(
            applicant?.name
          )}
        </div>

        <div className="candidate-info">
          <div className="candidate-name">
            {applicant?.name ||
              'Unknown'}
          </div>

          <div className="candidate-email">
            {applicant?.email}
          </div>

          {job?.title && (
            <div className="candidate-job-title">
              <span>💼</span>

              {job.title} at{' '}
              {job.company}
            </div>
          )}
        </div>

        {/* Status */}
        <div>
          <select
            className="status-select"
            value={currentStatus}
            disabled={saving}
            onChange={(e) =>
              handleStatusChange(
                e.target.value
              )
            }
            style={{
              color:
                getStatusColor(
                  currentStatus
                ),
            }}
          >
            {Object.values(
              APPLICATION_STATUS
            ).map((status) => (
              <option
                key={status}
                value={status}
                style={{
                  color:
                    getStatusColor(
                      status
                    ),
                }}
              >
                {status
                  .charAt(0)
                  .toUpperCase() +
                  status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cover Letter */}
      {coverLetter && (
        <div
          style={{
            fontSize: 13,
            color:
              'var(--text-secondary)',
            background:
              'var(--bg-elevated)',
            borderRadius:
              'var(--radius-sm)',
            padding: '10px 12px',
            marginBottom: 10,
            lineHeight: 1.6,
          }}
        >
          "
          {coverLetter.slice(
            0,
            150
          )}

          {coverLetter.length > 150
            ? '...'
            : ''}
          "
        </div>
      )}

      {/* Meta */}
      <div className="candidate-meta">
        <span className="candidate-meta-item">
          🕐 Applied{' '}
          {timeSince(createdAt)}
        </span>
      </div>

      {/* Resume */}
      {resume && (
        <div className="candidate-actions">
          <a
            className="resume-btn"
            href={resume}
            target="_blank"
            rel="noreferrer"
          >
            📄 View Resume
          </a>
        </div>
      )}
    </div>
  );
};

export default CandidateCard;