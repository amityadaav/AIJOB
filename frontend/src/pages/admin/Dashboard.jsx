import { useEffect, useState } from 'react';

import './Dashboard.css';

import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import DashboardStats from '../../components/admin/DashboardStats';
import Loader from '../../components/common/Loader';

import {
  adminAPI,
  jobsAPI,
  applicationsAPI,
} from '../../api/endpoints';

import {
  timeSince,
  getInitials,
} from '../../utils/helpers';

const AdminDashboard = () => {
  const [data, setData] = useState({
    users: [],
    jobs: [],
    applications: [],
  });

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // Fetch All Data
        const [
          usersRes,
          jobsRes,
          appsRes,
        ] = await Promise.all([
          adminAPI.getAllUsers(),

          jobsAPI.getAllJobs(),

          applicationsAPI.getUserApplications(),
        ]);

        // Set Data
        setData({
          users:
            usersRes.data.users ||
            [],

          jobs:
            jobsRes.data.jobs ||
            [],

          applications:
            appsRes.data
              .applications || [],
        });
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
    totalUsers:
      data.users.length,

    totalJobs:
      data.jobs.length,

    totalApplications:
      data.applications.length,

    totalRecruiters:
      data.users.filter(
        (user) =>
          user.role ===
          'recruiter'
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
              <div className="page-title">
                Admin Dashboard
              </div>

              <div className="page-subtitle">
                Platform overview and
                analytics
              </div>

              {/* Stats */}
              <DashboardStats
                stats={stats}
              />

              <div className="dashboard-grid">
                {/* Recent Users */}
                <div className="dashboard-card">
                  <div className="dashboard-card-title">
                    👤 Recent Users
                  </div>

                  <div className="recent-list">
                    {data.users
                      .slice(0, 5)
                      .map((user) => (
                        <div
                          className="recent-item"
                          key={
                            user._id
                          }
                        >
                          <div
                            className="user-avatar"
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius:
                                '50%',
                              background:
                                'var(--accent)',
                              display:
                                'flex',
                              alignItems:
                                'center',
                              justifyContent:
                                'center',
                              fontSize: 11,
                              fontWeight: 700,
                              color:
                                '#fff',
                              flexShrink: 0,
                            }}
                          >
                            {getInitials(
                              user.name
                            )}
                          </div>

                          <div className="recent-item-info">
                            <div className="recent-item-name">
                              {
                                user.name
                              }
                            </div>

                            <div className="recent-item-meta">
                              {
                                user.role
                              }{' '}
                              ·{' '}
                              {timeSince(
                                user.createdAt
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Recent Jobs */}
                <div className="dashboard-card">
                  <div className="dashboard-card-title">
                    💼 Recent Jobs
                  </div>

                  <div className="recent-list">
                    {data.jobs
                      .slice(0, 5)
                      .map((job) => (
                        <div
                          className="recent-item"
                          key={
                            job._id
                          }
                        >
                          <div
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 8,
                              background:
                                'rgba(56,189,248,0.12)',
                              display:
                                'flex',
                              alignItems:
                                'center',
                              justifyContent:
                                'center',
                              fontSize: 14,
                              flexShrink: 0,
                            }}
                          >
                            💼
                          </div>

                          <div className="recent-item-info">
                            <div className="recent-item-name">
                              {
                                job.title
                              }
                            </div>

                            <div className="recent-item-meta">
                              {
                                job.company
                              }{' '}
                              ·{' '}
                              {timeSince(
                                job.createdAt
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;