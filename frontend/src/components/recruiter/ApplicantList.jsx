import { useState } from 'react';
import './ApplicantList.css';
import CandidateCard from './CandidateCard';
import { APPLICATION_STATUS } from '../../utils/constants';

const ALL = 'all';
const filters = [ALL, ...Object.values(APPLICATION_STATUS)];

const ApplicantList = ({ applications = [], onUpdate }) => {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const filtered =
    activeFilter === ALL
      ? applications
      : applications.filter((a) => a.status === activeFilter);

  const countFor = (f) =>
    f === ALL ? applications.length : applications.filter((a) => a.status === f).length;

  return (
    <div className="applicant-list">
      <div className="section-header">
        <div>
          <div className="section-title">All Applicants</div>
          <div className="section-subtitle">{applications.length} total applications</div>
        </div>
      </div>

      <div className="applicants-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-chip${activeFilter === f ? ' active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f === ALL ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)} ({countFor(f)})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="applicants-empty">
          <div className="applicants-empty-icon">📭</div>
          <div className="applicants-empty-title">No applicants here</div>
          <div style={{ fontSize: 13 }}>Try a different filter</div>
        </div>
      ) : (
        <div className="applicants-grid">
          {filtered.map((app, i) => (
            <CandidateCard key={app._id} application={app} index={i} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicantList;