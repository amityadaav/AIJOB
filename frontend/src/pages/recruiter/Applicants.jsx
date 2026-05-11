// import { useEffect, useState } from 'react';

// import Navbar from '../../components/common/Navbar';
// import Sidebar from '../../components/common/Sidebar';
// import ApplicantList from '../../components/recruiter/ApplicantList';
// import Loader from '../../components/common/Loader';

// import {
//   applicationsAPI,
// } from '../../api/endpoints';

// import './Applicants.css';

// const Applicants = () => {
//   const [applications, setApplications] =
//     useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   // Load Applications
//   const load = async () => {
//     setLoading(true);

//     try {
//       // Fetch Applications
//       const res =
//         await applicationsAPI.getUserApplications();

//       setApplications(
//         res.data.applications || []
//       );
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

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
//           {loading ? (
//             <Loader />
//           ) : (
//             <ApplicantList
//               applications={
//                 applications
//               }
//               onUpdate={load}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Applicants;

import { useEffect, useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import ApplicantList from '../../components/recruiter/ApplicantList';
import Loader from '../../components/common/Loader';
import { applicationsAPI } from '../../api/endpoints';
import './Applicants.css';

const Applicants = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      // ✅ FIX 1: recruiter sees apps via /recruiter/applications, not /users/applications
      // ✅ FIX 2: axios interceptor unwraps .data — no res.data needed
      const res = await applicationsAPI.getRecruiterApplications();
      setApplications(res.applications || res || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load applicants.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="page-layout">
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar />
        <div className="page-content">
          {loading ? (
            <Loader />
          ) : error ? (
            <div style={{ padding: 24, color: 'red' }}>{error}</div>
          ) : (
            <ApplicantList applications={applications} onUpdate={load} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Applicants;