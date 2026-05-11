// import React, { useState, useEffect } from 'react'
// import './Dashboard.css'
// import { applicationsAPI } from '../../api/endpoints'
// import Navbar from '../../components/common/Navbar'
// import ResumeUpload from '../../components/user/ResumeUpload'
// import RecommendationList from '../../components/user/RecommendationList'
// import Loader from '../../components/common/Loader'
// import toast from 'react-hot-toast'
// import { FaFileAlt, FaCheckCircle, FaClock } from 'react-icons/fa'

// const UserDashboard = () => {
//   const [applications, setApplications] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [stats, setStats] = useState({
//     totalApplications: 0,
//     pending: 0,
//     accepted: 0,
//     rejected: 0
//   })

//   useEffect(() => {
//     fetchApplications()
//   }, [])

//   const fetchApplications = async () => {
//     try {
//       const response = await applicationsAPI.getUserApplications()
//       setApplications(response.data)
//       calculateStats(response.data)
//     } catch (error) {
//       toast.error('Failed to load applications')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const calculateStats = (apps) => {
//     const stats = {
//       totalApplications: apps.length,
//       pending: apps.filter(a => a.status === 'pending').length,
//       accepted: apps.filter(a => a.status === 'accepted' || a.status === 'hired').length,
//       rejected: apps.filter(a => a.status === 'rejected').length
//     }
//     setStats(stats)
//   }

//   const handleApply = () => {
//     toast.success('Application submitted successfully!')
//     fetchApplications()
//   }

//   if (loading) return <Loader />

//   return (
//     <div>
//       <Navbar />

//       <div className="dashboard-container">

//         <h1 className="dashboard-title">Welcome to Your Dashboard</h1>

//         {/* Stats */}
//         <div className="stats-grid">
//           <div className="stat-card">
//             <p>Total Applications</p>
//             <h2>{stats.totalApplications}</h2>
//             <FaFileAlt className="icon blue" />
//           </div>

//           <div className="stat-card">
//             <p>Pending Review</p>
//             <h2 className="yellow">{stats.pending}</h2>
//             <FaClock className="icon yellow" />
//           </div>

//           <div className="stat-card">
//             <p>Accepted</p>
//             <h2 className="green">{stats.accepted}</h2>
//             <FaCheckCircle className="icon green" />
//           </div>

//           <div className="stat-card">
//             <p>Rejected</p>
//             <h2 className="red">{stats.rejected}</h2>
//             <FaFileAlt className="icon red" />
//           </div>
//         </div>

//         {/* Main Layout */}
//         <div className="dashboard-grid">

//           {/* Left */}
//           <div>
//             <ResumeUpload onUploadSuccess={() => toast.success('Resume updated!')} />

//             <div className="dashboard-card">
//               <h3>Recent Applications</h3>

//               {applications.slice(0, 5).map((app) => (
//                 <div key={app._id} className="application-item">
//                   <p className="job-title">{app.job?.title}</p>
//                   <p className="company">{app.job?.company}</p>

//                   <span className={`badge ${app.status}`}>
//                     {app.status}
//                   </span>
//                 </div>
//               ))}

//               {applications.length === 0 && (
//                 <p className="empty">No applications yet</p>
//               )}
//             </div>
//           </div>

//           {/* Right */}
//           <div>
//             <RecommendationList onApply={handleApply} />
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default UserDashboard

// import React, { useState, useEffect } from 'react';
// import './Dashboard.css';
// import { applicationsAPI } from '../../api/endpoints';
// import Navbar from '../../components/common/Navbar';
// import ResumeUpload from '../../components/user/ResumeUpload';
// import RecommendationList from '../../components/user/RecommendationList';
// import Loader from '../../components/common/Loader';
// import toast from 'react-hot-toast';
// import { FaFileAlt, FaCheckCircle, FaClock } from 'react-icons/fa';

// const UserDashboard = () => {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     totalApplications: 0,
//     pending: 0,
//     accepted: 0,
//     rejected: 0,
//   });

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const fetchApplications = async () => {
//     try {
//       const response = await applicationsAPI.getUserApplications();

//       // ✅ axios interceptor unwraps .data — response IS the data object
//       const apps = response.applications || response || [];

//       setApplications(apps);
//       calculateStats(apps);
//     } catch (error) {
//       toast.error('Failed to load applications');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const calculateStats = (apps) => {
//     setStats({
//       totalApplications: apps.length,
//       pending:  apps.filter((a) => a.status === 'pending').length,
//       accepted: apps.filter((a) => a.status === 'accepted' || a.status === 'hired').length,
//       rejected: apps.filter((a) => a.status === 'rejected').length,
//     });
//   };

//   const handleApply = () => {
//     toast.success('Application submitted successfully!');
//     fetchApplications();
//   };

//   if (loading) return <Loader />;

//   return (
//     <div>
//       <Navbar />
//       <div className="dashboard-container">
//         <h1 className="dashboard-title">Welcome to Your Dashboard</h1>

//         {/* Stats */}
//         <div className="stats-grid">
//           <div className="stat-card">
//             <p>Total Applications</p>
//             <h2>{stats.totalApplications}</h2>
//             <FaFileAlt className="icon blue" />
//           </div>
//           <div className="stat-card">
//             <p>Pending Review</p>
//             <h2 className="yellow">{stats.pending}</h2>
//             <FaClock className="icon yellow" />
//           </div>
//           <div className="stat-card">
//             <p>Accepted</p>
//             <h2 className="green">{stats.accepted}</h2>
//             <FaCheckCircle className="icon green" />
//           </div>
//           <div className="stat-card">
//             <p>Rejected</p>
//             <h2 className="red">{stats.rejected}</h2>
//             <FaFileAlt className="icon red" />
//           </div>
//         </div>

//         {/* Main Layout */}
//         <div className="dashboard-grid">
//           {/* Left */}
//           <div>
//             <ResumeUpload onUploadSuccess={() => toast.success('Resume updated!')} />
//             <div className="dashboard-card">
//               <h3>Recent Applications</h3>
//               {applications.slice(0, 5).map((app) => (
//                 <div key={app._id} className="application-item">
//                   <p className="job-title">{app.job?.title}</p>
//                   <p className="company">{app.job?.company}</p>
//                   <span className={`badge ${app.status}`}>{app.status}</span>
//                 </div>
//               ))}
//               {applications.length === 0 && (
//                 <p className="empty">No applications yet</p>
//               )}
//             </div>
//           </div>

//           {/* Right */}
//           <div>
//             <RecommendationList onApply={handleApply} />
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default UserDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FaTachometerAlt, FaUser, FaBriefcase, FaBookmark,
  FaFileAlt, FaBell, FaCog, FaSignOutAlt,
  FaSearch, FaCheckCircle, FaArrowRight,
} from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import { applicationsAPI, jobsAPI } from '../../api/endpoints';
import './Dashboard.css';

const SIDEBAR_LINKS = [
  { icon: <FaTachometerAlt />, label: 'Dashboard',     path: '/home',                active: true },
  { icon: <FaUser />,          label: 'My Profile',    path: '/user/profile' },
  { icon: <FaBriefcase />,     label: 'Applied Jobs',  path: '/user/applications' },
  { icon: <FaBookmark />,      label: 'Saved Jobs',    path: '/user/saved' },
  { icon: <FaFileAlt />,       label: 'Resume',        path: '/user/resume' },
  { icon: <FaBell />,          label: 'Notifications', path: '/user/notifications' },
  { icon: <FaCog />,           label: 'Settings',      path: '/user/settings' },
];

const APPLY_STEPS = [
  { icon: <FaFileAlt />,      label: 'Select Resume',         sub: '(Auto Attach)' },
  { icon: <FaFileAlt />,      label: 'Add Cover Letter',      sub: '(Optional)' },
  { icon: <FaSearch />,       label: 'Review',                sub: '' },
  { icon: <FaCheckCircle />,  label: 'Application Submitted', sub: '', done: true },
];

const NOTIF_ITEMS = ['Application Update','Interview Calls','New Matching Jobs','Company Messages'];

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [recentJobs,   setRecentJobs]   = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [appsRes, jobsRes] = await Promise.all([
          applicationsAPI.getUserApplications(),
          jobsAPI.getAllJobs({ limit: 6 }),
        ]);
        setApplications(appsRes.applications || appsRes || []);
        const jobs = jobsRes.jobs || jobsRes || [];
        setRecentJobs(jobs.slice(0, 3));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const FALLBACK_JOBS = [
    { title: 'Frontend Developer', company: 'ABC Corp' },
    { title: 'Backend Developer',  company: 'XYZ Ltd'  },
    { title: 'UI/UX Designer',     company: 'DesignHub' },
  ];

  const displayJobs = recentJobs.length
    ? recentJobs.map(j => ({ title: j.title, company: j.company }))
    : FALLBACK_JOBS;

  return (
    <div className="ud-root">

      {/* SIDEBAR */}
      <aside className="ud-sidebar">
        <div className="ud-brand">
          <div className="ud-brand-dot" />
          <span>HirePe</span>
        </div>

        <nav className="ud-nav">
          {SIDEBAR_LINKS.map((l) => (
            <Link key={l.label} to={l.path}
              className={`ud-nav-item${l.active ? ' is-active' : ''}`}>
              <span className="ud-nav-icon">{l.icon}</span>
              <span>{l.label}</span>
            </Link>
          ))}
        </nav>

        <button className="ud-logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* MAIN */}
      <div className="ud-main">

        {/* Section label */}
        <div className="ud-section-label">3. AFTER LOGIN – JOB SEEKER FLOW</div>

        <div className="ud-content">

          {/* LEFT */}
          <div className="ud-left">

            {/* Overview */}
            <div className="ud-card">
              <div className="ud-card-head">Dashboard (Overview)</div>
              <div className="ud-stat-row">

                <div className="ud-stat ud-stat--green">
                  <div className="ud-stat-icon-box ud-icon--green"><FaBriefcase /></div>
                  <div className="ud-stat-name">Recommended Jobs</div>
                  <div className="ud-stat-badge">{applications.length + 10} New Jobs</div>
                  <div className="ud-stat-arrow">↙</div>
                </div>

                <div className="ud-stat ud-stat--blue">
                  <div className="ud-stat-icon-box ud-icon--blue"><FaUser /></div>
                  <div className="ud-stat-name">Applied Jobs</div>
                  <div className="ud-stat-num">{applications.length}</div>
                  <div className="ud-stat-arrow">↙</div>
                </div>

                <div className="ud-stat ud-stat--orange">
                  <div className="ud-stat-icon-box ud-icon--orange"><FaBookmark /></div>
                  <div className="ud-stat-name">Saved Jobs</div>
                  <div className="ud-stat-num">85%</div>
                  <div className="ud-stat-arrow">↙</div>
                </div>

              </div>
            </div>

            {/* Recently Viewed */}
            <div className="ud-card">
              <div className="ud-card-head">Recently Viewed Jobs</div>
              <ul className="ud-recent">
                {displayJobs.map(({ title, company }) => (
                  <li key={title} className="ud-recent-item">
                    <span className="ud-dot" />
                    <span className="ud-job-title">{title}</span>
                    <span className="ud-job-co"> – {company}</span>
                  </li>
                ))}
              </ul>
              <Link to="/home" className="ud-view-all">View All</Link>
            </div>

          </div>

          {/* RIGHT */}
          <div className="ud-right">

            <div className="ud-card ud-info-card">
              <div className="ud-info-title">My Profile</div>
              {['Personal Details','Education','Experience','Skills','Resume Upload'].map(i => (
                <div key={i} className="ud-info-item"><span className="ud-bullet">•</span>{i}</div>
              ))}
            </div>

            <div className="ud-card ud-info-card">
              <div className="ud-info-title">Find Jobs</div>
              {['Search / Filter','By Location','By Salary','By Experience','By Company','Remote / On-site'].map(i => (
                <div key={i} className="ud-info-item"><span className="ud-bullet">•</span>{i}</div>
              ))}
            </div>

            <div className="ud-card ud-info-card ud-info-card--hl">
              <div className="ud-info-title">Job Details</div>
              {['Full Description','Skills Required','Salary','Experience','Company Info'].map(i => (
                <div key={i} className="ud-info-item"><span className="ud-bullet">•</span>{i}</div>
              ))}
              <Link to="/home" className="ud-apply-now-btn">Apply Now</Link>
            </div>

          </div>
        </div>

        {/* APPLY FLOW */}
        <div className="ud-card ud-flow-card">
          <div className="ud-card-head">Apply Flow</div>
          <div className="ud-flow">
            {APPLY_STEPS.map((step, i) => (
              <React.Fragment key={step.label}>
                <div className={`ud-step${step.done ? ' ud-step--done' : ''}`}>
                  <div className={`ud-step-circle${step.done ? ' ud-step-circle--done' : ''}`}>
                    {step.icon}
                  </div>
                  <div className="ud-step-lbl">{step.label}</div>
                  {step.sub && <div className="ud-step-sub">{step.sub}</div>}
                </div>
                {i < APPLY_STEPS.length - 1 && (
                  <div className="ud-flow-arrow"><FaArrowRight /></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* NOTIFICATION BAR */}
        <div className="ud-notif-bar">
          <FaBell className="ud-notif-bell" />
          <span className="ud-notif-title">Notifications</span>
          {NOTIF_ITEMS.map(n => (
            <span key={n} className="ud-notif-chip">• {n}</span>
          ))}
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;