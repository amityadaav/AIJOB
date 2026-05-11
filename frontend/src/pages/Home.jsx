// import { useEffect, useState } from 'react';

// import './Home.css';

// import Navbar from '../components/common/Navbar';
// import Sidebar from '../components/common/Sidebar';
// import JobCard from '../components/user/JobCard';
// import RecommendationList from '../components/user/RecommendationList';
// import Loader from '../components/common/Loader';

// import {
//   jobsAPI,
//   applicationsAPI,
// } from '../api/endpoints';

// import {
//   JOB_TYPES,
// } from '../utils/constants';

// import useAuth from '../hooks/useAuth';

// const LIMIT = 12;

// const Home = () => {
//   const { user } = useAuth();

//   const [jobs, setJobs] = useState([]);
//   const [recJobs, setRecJobs] =
//     useState([]);

//   const [appliedIds, setAppliedIds] =
//     useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [search, setSearch] =
//     useState('');

//   const [query, setQuery] =
//     useState('');

//   const [typeFilter, setTypeFilter] =
//     useState('');

//   const [page, setPage] =
//     useState(1);

//   const [total, setTotal] =
//     useState(0);

//   // Load Jobs
//   const load = async () => {
//     setLoading(true);

//     try {
//       const params = {
//         limit: LIMIT,
//         page: 1,
//       };

//       if (query) {
//         params.search = query;
//       }

//       if (typeFilter) {
//         params.type = typeFilter;
//       }

//       // Fetch Jobs + Applications
//       const [jobsRes, appsRes] =
//         await Promise.all([
//           jobsAPI.getAllJobs(params),

//           applicationsAPI.getUserApplications(),
//         ]);

//       // Jobs
//       setJobs(
//         jobsRes.data.jobs || []
//       );

//       setTotal(
//         jobsRes.data.total || 0
//       );

//       // Applied Jobs
//       setAppliedIds(
//         (
//           appsRes.data
//             .applications || []
//         ).map(
//           (application) =>
//             application.job?._id ||
//             application.job
//         )
//       );

//       // Recommended Jobs
//       setRecJobs(
//         (
//           jobsRes.data.jobs || []
//         ).slice(0, 4)
//       );

//       setPage(1);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, [query, typeFilter]);

//   // After Apply
//   const handleApplied = (jobId) => {
//     setAppliedIds((prev) => [
//       ...prev,
//       jobId,
//     ]);
//   };

//   // Search
//   const handleSearch = (e) => {
//     e.preventDefault();

//     setQuery(search);
//   };

//   return (
//     <div className="page-layout">
//       <Sidebar />

//       <div
//         style={{
//           flex: 1,
//           display: 'flex',
//           flexDirection: 'column',
//           overflow: 'hidden',
//         }}
//       >
//         <Navbar />

//         <div className="page-content">
//           <div className="home-page">
//             {/* Hero */}
//             <div className="home-hero">
//               <div className="home-hero-title">
//                 Good to see you,{' '}
//                 {user?.name?.split(
//                   ' '
//                 )[0]}{' '}
//                 👋
//               </div>

//               <div className="home-hero-sub">
//                 Find your next
//                 opportunity from
//                 thousands of openings
//               </div>

//               {/* Search */}
//               <form
//                 className="home-search-row"
//                 onSubmit={handleSearch}
//               >
//                 <input
//                   className="home-search-input"
//                   placeholder="Search jobs, companies, skills..."
//                   value={search}
//                   onChange={(e) =>
//                     setSearch(
//                       e.target.value
//                     )
//                   }
//                 />

//                 <button
//                   type="submit"
//                   className="home-search-btn"
//                 >
//                   Search
//                 </button>
//               </form>
//             </div>

//             {/* Recommendations */}
//             {!query &&
//               !typeFilter && (
//                 <RecommendationList
//                   jobs={recJobs}
//                   appliedIds={
//                     appliedIds
//                   }
//                   onApplied={
//                     handleApplied
//                   }
//                 />
//               )}

//             {/* Filters */}
//             <div className="jobs-toolbar">
//               <div className="jobs-count">
//                 {loading
//                   ? 'Loading...'
//                   : `${
//                       total ||
//                       jobs.length
//                     } jobs found`}
//               </div>

//               <div className="jobs-filters">
//                 <button
//                   className={`filter-chip${
//                     !typeFilter
//                       ? ' active'
//                       : ''
//                   }`}
//                   onClick={() =>
//                     setTypeFilter('')
//                   }
//                 >
//                   All
//                 </button>

//                 {JOB_TYPES.map(
//                   (type) => (
//                     <button
//                       key={type}
//                       className={`filter-chip${
//                         typeFilter ===
//                         type
//                           ? ' active'
//                           : ''
//                       }`}
//                       onClick={() =>
//                         setTypeFilter(
//                           typeFilter ===
//                             type
//                             ? ''
//                             : type
//                         )
//                       }
//                     >
//                       {type}
//                     </button>
//                   )
//                 )}
//               </div>
//             </div>

//             {/* Jobs */}
//             {loading ? (
//               <Loader />
//             ) : jobs.length === 0 ? (
//               <div
//                 style={{
//                   textAlign: 'center',
//                   padding:
//                     '80px 20px',
//                   color:
//                     'var(--text-muted)',
//                 }}
//               >
//                 <div
//                   style={{
//                     fontSize: 40,
//                     marginBottom: 12,
//                   }}
//                 >
//                   🔍
//                 </div>

//                 <div
//                   style={{
//                     fontSize: 16,
//                     fontWeight: 600,
//                     color:
//                       'var(--text-secondary)',
//                     marginBottom: 6,
//                   }}
//                 >
//                   No jobs found
//                 </div>

//                 <div
//                   style={{
//                     fontSize: 13,
//                   }}
//                 >
//                   Try adjusting your
//                   search or filters
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <div className="jobs-grid">
//                   {jobs.map(
//                     (
//                       job,
//                       index
//                     ) => (
//                       <JobCard
//                         key={job._id}
//                         job={job}
//                         index={
//                           index
//                         }
//                         appliedIds={
//                           appliedIds
//                         }
//                         onApplied={
//                           handleApplied
//                         }
//                       />
//                     )
//                   )}
//                 </div>

//                 {/* Load More */}
//                 {jobs.length <
//                   total && (
//                   <div className="load-more">
//                     <button
//                       className="load-more-btn"
//                       onClick={() => {}}
//                     >
//                       Load More
//                       Jobs
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default Home;
// import { useEffect, useState } from 'react';
// import './Home.css';
// import Navbar from '../components/common/Navbar';
// import Sidebar from '../components/common/Sidebar';
// import JobCard from '../components/user/JobCard';
// import RecommendationList from '../components/user/RecommendationList';
// import Loader from '../components/common/Loader';
// import { jobsAPI, applicationsAPI } from '../api/endpoints';
// import { JOB_TYPES } from '../utils/constants';
// import useAuth from '../hooks/useAuth';

// const LIMIT = 12;

// const Home = () => {
//   const { user } = useAuth();

//   const [jobs, setJobs]           = useState([]);
//   const [recJobs, setRecJobs]     = useState([]);
//   const [appliedIds, setAppliedIds] = useState([]);
//   const [loading, setLoading]     = useState(true);
//   const [search, setSearch]       = useState('');
//   const [query, setQuery]         = useState('');
//   const [typeFilter, setTypeFilter] = useState('');
//   const [page, setPage]           = useState(1);
//   const [total, setTotal]         = useState(0);

//   const load = async () => {
//     setLoading(true);
//     try {
//       const params = { limit: LIMIT, page: 1 };
//       if (query)      params.search = query;
//       if (typeFilter) params.type   = typeFilter;

//       const [jobsRes, appsRes] = await Promise.all([
//         jobsAPI.getAllJobs(params),
//         applicationsAPI.getUserApplications(),
//       ]);

//       // ✅ axios interceptor already unwraps .data — use directly
//       const allJobs      = jobsRes.jobs         || [];
//       const allApps      = appsRes.applications || appsRes || [];

//       setJobs(allJobs);
//       setTotal(jobsRes.total || allJobs.length);
//       setAppliedIds(allApps.map((a) => a.job?._id || a.job));
//       setRecJobs(allJobs.slice(0, 4));
//       setPage(1);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, [query, typeFilter]);

//   const handleApplied = (jobId) => setAppliedIds((prev) => [...prev, jobId]);
//   const handleSearch  = (e) => { e.preventDefault(); setQuery(search); };

//   return (
//     <div className="page-layout">
//       <Sidebar />
//       <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
//         <Navbar />
//         <div className="page-content">
//           <div className="home-page">

//             {/* Hero */}
//             <div className="home-hero">
//               <div className="home-hero-title">
//                 Good to see you, {user?.name?.split(' ')[0]} 👋
//               </div>
//               <div className="home-hero-sub">
//                 Find your next opportunity from thousands of openings
//               </div>
//               <form className="home-search-row" onSubmit={handleSearch}>
//                 <input
//                   className="home-search-input"
//                   placeholder="Search jobs, companies, skills..."
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                 />
//                 <button type="submit" className="home-search-btn">Search</button>
//               </form>
//             </div>

//             {/* Recommendations */}
//             {!query && !typeFilter && (
//               <RecommendationList
//                 jobs={recJobs}
//                 appliedIds={appliedIds}
//                 onApplied={handleApplied}
//               />
//             )}

//             {/* Filters */}
//             <div className="jobs-toolbar">
//               <div className="jobs-count">
//                 {loading ? 'Loading...' : `${total || jobs.length} jobs found`}
//               </div>
//               <div className="jobs-filters">
//                 <button
//                   className={`filter-chip${!typeFilter ? ' active' : ''}`}
//                   onClick={() => setTypeFilter('')}
//                 >All</button>
//                 {JOB_TYPES.map((type) => (
//                   <button
//                     key={type}
//                     className={`filter-chip${typeFilter === type ? ' active' : ''}`}
//                     onClick={() => setTypeFilter(typeFilter === type ? '' : type)}
//                   >{type}</button>
//                 ))}
//               </div>
//             </div>

//             {/* Jobs Grid */}
//             {loading ? (
//               <Loader />
//             ) : jobs.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
//                 <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
//                 <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
//                   No jobs found
//                 </div>
//                 <div style={{ fontSize: 13 }}>Try adjusting your search or filters</div>
//               </div>
//             ) : (
//               <>
//                 <div className="jobs-grid">
//                   {jobs.map((job, index) => (
//                     <JobCard
//                       key={job._id}
//                       job={job}
//                       index={index}
//                       appliedIds={appliedIds}
//                       onApplied={handleApplied}
//                     />
//                   ))}
//                 </div>
//                 {jobs.length < total && (
//                   <div className="load-more">
//                     <button className="load-more-btn" onClick={() => {}}>
//                       Load More Jobs
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


import { useEffect, useState } from 'react';
import './Home.css';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import JobCard from '../components/user/JobCard';
import RecommendationList from '../components/user/RecommendationList';
import Loader from '../components/common/Loader';
import { jobsAPI, applicationsAPI } from '../api/endpoints';
import { JOB_TYPES } from '../utils/constants';
import useAuth from '../hooks/useAuth';

const LIMIT = 12;

// ── Inline SVG icons ────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const NoResultsIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

const WaveIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 11.5a4.5 4.5 0 0 1 9 0"/>
    <path d="M3 11.5a8.5 8.5 0 0 1 17 0"/>
    <line x1="12" y1="19" x2="12" y2="11.5"/>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

// ───────────────────────────────────────────────────────────────

const Home = () => {
  const { user } = useAuth();

  const [jobs, setJobs]             = useState([]);
  const [recJobs, setRecJobs]       = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [query, setQuery]           = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage]             = useState(1);
  const [total, setTotal]           = useState(0);

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: LIMIT, page: 1 };
      if (query)      params.search = query;
      if (typeFilter) params.type   = typeFilter;

      const [jobsRes, appsRes] = await Promise.all([
        jobsAPI.getAllJobs(params),
        applicationsAPI.getUserApplications(),
      ]);

      const allJobs = jobsRes.jobs         || [];
      const allApps = appsRes.applications || appsRes || [];

      setJobs(allJobs);
      setTotal(jobsRes.total || allJobs.length);
      setAppliedIds(allApps.map((a) => a.job?._id || a.job));
      setRecJobs([]); // ✅ empty until AI endpoint is ready
      setPage(1);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [query, typeFilter]);

  const handleApplied = (jobId) => setAppliedIds((prev) => [...prev, jobId]);
  const handleSearch  = (e) => { e.preventDefault(); setQuery(search); };

  return (
    <div className="page-layout">
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar />
        <div className="page-content">
          <div className="home-page">

            {/* Hero */}
            <div className="home-hero">
              <div className="home-hero-greeting">
                <span className="home-hero-wave"><WaveIcon /></span>
                <span>Good to see you, {user?.name?.split(' ')[0]}</span>
              </div>
              <div className="home-hero-title">
                Find Your Next <span className="home-hero-accent">Opportunity</span>
              </div>
              <div className="home-hero-sub">
                Thousands of openings matched to your skills and experience
              </div>
              <form className="home-search-row" onSubmit={handleSearch}>
                <span className="home-search-icon"><SearchIcon /></span>
                <input
                  className="home-search-input"
                  placeholder="Search jobs, companies, skills..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="home-search-btn">Search</button>
              </form>
            </div>

            {/* Recommendations — hidden until AI endpoint is ready */}
            {!query && !typeFilter && recJobs.length > 0 && (
              <RecommendationList
                jobs={recJobs}
                appliedIds={appliedIds}
                onApplied={handleApplied}
              />
            )}

            {/* Filters */}
            <div className="jobs-toolbar">
              <div className="jobs-count">
                <BriefcaseIcon />
                {loading ? 'Loading...' : `${total || jobs.length} jobs found`}
              </div>
              <div className="jobs-filters">
                <button
                  className={`filter-chip${!typeFilter ? ' active' : ''}`}
                  onClick={() => setTypeFilter('')}
                >All</button>
                {JOB_TYPES.map((type) => (
                  <button
                    key={type}
                    className={`filter-chip${typeFilter === type ? ' active' : ''}`}
                    onClick={() => setTypeFilter(typeFilter === type ? '' : type)}
                  >{type}</button>
                ))}
              </div>
            </div>

            {/* Jobs Grid */}
            {loading ? (
              <Loader />
            ) : jobs.length === 0 ? (
              <div className="home-empty">
                <div className="home-empty-icon"><NoResultsIcon /></div>
                <div className="home-empty-title">No jobs found</div>
                <div className="home-empty-sub">Try adjusting your search or filters</div>
              </div>
            ) : (
              <>
                <div className="jobs-grid">
                  {jobs.map((job, index) => (
                    <JobCard
                      key={job._id}
                      job={job}
                      index={index}
                      appliedIds={appliedIds}
                      onApplied={handleApplied}
                    />
                  ))}
                </div>
                {jobs.length < total && (
                  <div className="load-more">
                    <button className="load-more-btn" onClick={() => {}}>
                      <ChevronDownIcon /> Load More Jobs
                    </button>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;