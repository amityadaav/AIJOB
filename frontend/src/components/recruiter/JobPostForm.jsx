import { useState } from 'react';
import './JobPostForm.css';

import { jobsAPI } from '../../api/endpoints';

import {
  JOB_TYPES,
  EXPERIENCE_LEVELS,
} from '../../utils/constants';

const defaultForm = {
  title: '',
  company: '',
  location: '',
  type: 'Full-time',
  experience: 'Mid Level',
  description: '',
  requirements: '',
  salaryMin: '',
  salaryMax: '',
  skills: [],
};

const JobPostForm = ({ onSuccess }) => {
  const [form, setForm] = useState(defaultForm);
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Update Form
  const set = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Add Skill
  const addSkill = (e) => {
    if (
      (e.key === 'Enter' || e.key === ',') &&
      skillInput.trim()
    ) {
      e.preventDefault();

      const skill = skillInput
        .trim()
        .replace(/,$/, '');

      if (!form.skills.includes(skill)) {
        set('skills', [...form.skills, skill]);
      }

      setSkillInput('');
    }
  };

  // Remove Skill
  const removeSkill = (skill) => {
    set(
      'skills',
      form.skills.filter((s) => s !== skill)
    );
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      await jobsAPI.createJob({
        ...form,

        salaryMin:
          Number(form.salaryMin) || undefined,

        salaryMax:
          Number(form.salaryMax) || undefined,
      });

      setSuccess(true);

      setForm(defaultForm);

      if (onSuccess) {
        onSuccess();
      }

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          'Failed to create job'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="job-post-form"
      onSubmit={handleSubmit}
    >
      {/* Header */}
      <div className="page-title">
        Post a New Job
      </div>

      <div
        className="page-subtitle"
        style={{ marginBottom: 24 }}
      >
        Fill in the details to attract the
        best candidates
      </div>

      {/* Error */}
      {error && (
        <div
          className="auth-error-banner"
          style={{ marginBottom: 16 }}
        >
          {error}
        </div>
      )}

      {/* Success */}
      {success && (
        <div
          style={{
            background:
              'rgba(34,211,122,0.1)',
            border:
              '1px solid rgba(34,211,122,0.3)',
            color: 'var(--success)',
            padding: '12px 14px',
            borderRadius: 'var(--radius)',
            marginBottom: 16,
            fontSize: 13,
          }}
        >
          ✅ Job posted successfully!
        </div>
      )}

      {/* Basic Information */}
      <div className="form-section">
        <div className="form-section-title">
          💼 Basic Information
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">
              Job Title <span>*</span>
            </label>

            <input
              className="input"
              placeholder="e.g. Senior React Developer"
              value={form.title}
              onChange={(e) =>
                set('title', e.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Company <span>*</span>
            </label>

            <input
              className="input"
              placeholder="e.g. Acme Corp"
              value={form.company}
              onChange={(e) =>
                set('company', e.target.value)
              }
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">
              Location <span>*</span>
            </label>

            <input
              className="input"
              placeholder="e.g. Bengaluru / Remote"
              value={form.location}
              onChange={(e) =>
                set('location', e.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Job Type
            </label>

            <select
              className="input"
              value={form.type}
              onChange={(e) =>
                set('type', e.target.value)
              }
            >
              {JOB_TYPES.map((type) => (
                <option
                  key={type}
                  value={type}
                >
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">
              Experience Level
            </label>

            <select
              className="input"
              value={form.experience}
              onChange={(e) =>
                set(
                  'experience',
                  e.target.value
                )
              }
            >
              {EXPERIENCE_LEVELS.map(
                (level) => (
                  <option
                    key={level}
                    value={level}
                  >
                    {level}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              Salary Range (₹ / year)
            </label>

            <div className="salary-row">
              <input
                className="input"
                type="number"
                placeholder="Min"
                value={form.salaryMin}
                onChange={(e) =>
                  set(
                    'salaryMin',
                    e.target.value
                  )
                }
              />

              <div className="salary-sep">
                —
              </div>

              <input
                className="input"
                type="number"
                placeholder="Max"
                value={form.salaryMax}
                onChange={(e) =>
                  set(
                    'salaryMax',
                    e.target.value
                  )
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="form-section">
        <div className="form-section-title">
          📝 Description & Requirements
        </div>

        <div className="form-group">
          <label className="form-label">
            Job Description <span>*</span>
          </label>

          <textarea
            className="input"
            placeholder="Describe the role, responsibilities, and what you're looking for..."
            value={form.description}
            onChange={(e) =>
              set(
                'description',
                e.target.value
              )
            }
            style={{ minHeight: 130 }}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Requirements
          </label>

          <textarea
            className="input"
            placeholder="List qualifications, experience requirements..."
            value={form.requirements}
            onChange={(e) =>
              set(
                'requirements',
                e.target.value
              )
            }
          />
        </div>

        {/* Skills */}
        <div className="form-group">
          <label className="form-label">
            Skills (press Enter or comma to
            add)
          </label>

          <div className="tags-input-wrap">
            {form.skills.map((skill) => (
              <span
                className="tag-chip"
                key={skill}
              >
                {skill}

                <button
                  type="button"
                  onClick={() =>
                    removeSkill(skill)
                  }
                >
                  ×
                </button>
              </span>
            ))}

            <input
              placeholder={
                form.skills.length === 0
                  ? 'e.g. React, Node.js, SQL...'
                  : ''
              }
              value={skillInput}
              onChange={(e) =>
                setSkillInput(
                  e.target.value
                )
              }
              onKeyDown={addSkill}
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() =>
            setForm(defaultForm)
          }
        >
          Reset
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading
            ? 'Posting...'
            : '🚀 Post Job'}
        </button>
      </div>
    </form>
  );
};

export default JobPostForm;