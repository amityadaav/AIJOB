import { useEffect, useState } from 'react';

import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Loader from '../../components/common/Loader';

import {
  jobsAPI,
  applicationsAPI,
} from '../../api/endpoints';

import { timeSince } from '../../utils/helpers';
import { APPLICATION_STATUS } from '../../utils/constants';

import './Dashboard.css';

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // Get Recruiter Jobs
        // axios interceptor returns response.data directly, so jobsRes IS the data object
        const jobsRes = await jobsAPI.getAllJobs({ mine: true });

        const myJobs = jobsRes.jobs || jobsRes || []; // ✅ was: jobsRes.data.jobs

        setJobs(myJobs);

        // Get Applications For Each Job
        const appsArr = [];

        await Promise.all(
          myJobs.slice(0, 5).map(async (job) => {
            try {
              const res = await applicationsAPI.getJobApplications(job._id);

              appsArr.push(...(res.applications || res || [])); // ✅ was: res.data.applications

            } catch (error) {
              console.error(error);
            }
          })
        );

        setApplications(appsArr);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // Stats
  const stats = {
    totalJobs: jobs.length,
    totalApplications: applications.length,
    totalUsers: applications.filter(
      (a) => a.status === APPLICATION_STATUS.SHORTLISTED
    ).length,
    totalRecruiters: applications.filter(
      (a) => a.status === APPLICATION_STATUS.HIRED
    ).length,
  };

  return (
    <div className="page-layout">
      <Sidebar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Navbar />

        <div className="page-content">
          {loading ? (
            <Loader />
          ) : (
            <div className="dashboard-page">
              {/* Header */}
              <div className="page-title">Recruiter Dashboard</div>

              <div className="page-subtitle">
                Overview of your job postings and applicants
              </div>

              {/* Stats */}
              <div className="stats-grid">
                {[
                  { label: 'Jobs Posted',        value: stats.totalJobs,         icon: '💼', bg: 'rgba(56,189,248,0.12)'  },
                  { label: 'Total Applications', value: stats.totalApplications, icon: '📄', bg: 'rgba(110,91,255,0.12)'  },
                  { label: 'Shortlisted',        value: stats.totalUsers,        icon: '⭐', bg: 'rgba(245,197,66,0.12)'  },
                  { label: 'Hired',              value: stats.totalRecruiters,   icon: '✅', bg: 'rgba(34,211,122,0.12)'  },
                ].map((s) => (
                  <div className="stat-card" key={s.label}>
                    <div className="stat-card-header">
                      <span className="stat-card-label">{s.label}</span>
                      <div className="stat-card-icon" style={{ background: s.bg }}>
                        {s.icon}
                      </div>
                    </div>
                    <div className="stat-card-value">{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Jobs */}
              <div className="dashboard-card">
                <div className="dashboard-card-title">💼 My Job Postings</div>

                <div className="recent-list">
                  {jobs.length === 0 ? (
                    <div style={{ color: 'var(--text-muted)', fontSize: 14, padding: '20px 0' }}>
                      No jobs posted yet.
                    </div>
                  ) : (
                    jobs.map((job) => (
                      <div className="recent-item" key={job._id}>
                        <div
                          style={{
                            width: 32, height: 32, borderRadius: 8,
                            background: 'rgba(56,189,248,0.12)',
                            display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: 14, flexShrink: 0,
                          }}
                        >
                          💼
                        </div>

                        <div className="recent-item-info">
                          <div className="recent-item-name">{job.title}</div>
                          <div className="recent-item-meta">
                            {job.location} · {job.type} · {timeSince(job.createdAt)}
                          </div>
                        </div>

                        <span
                          style={{
                            fontSize: 11, padding: '3px 10px', borderRadius: 100,
                            background: job.status === 'open' ? 'rgba(34,211,122,0.12)' : 'rgba(255,77,109,0.12)',
                            color:      job.status === 'open' ? 'var(--success)'        : 'var(--danger)',
                            fontWeight: 600,
                          }}
                        >
                          {job.status || 'open'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;