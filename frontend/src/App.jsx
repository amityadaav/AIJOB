// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import { AuthProvider } from './context/AuthContext';
// // import PrivateRoute from './components/common/PrivateRoute';
// // import { ROLES } from './utils/constants';
// // import Hero from './components/common/Hero';

// // // Auth pages
// // import Login from './pages/auth/Login';
// // import Register from './pages/auth/Register';

// // // Admin pages
// // import AdminDashboard from './pages/admin/Dashboard';
// // import UsersPage from './pages/admin/Users';

// // // Recruiter pages
// // import RecruiterDashboard from './pages/recruiter/Dashboard';
// // import PostJob from './pages/recruiter/PostJob';
// // import Applicants from './pages/recruiter/Applicants';

// // // User pages
// // import Home from './pages/Home';

// // const App = () => (
// //   <BrowserRouter>
// //     <AuthProvider>
// //       <Routes>
// //         {/* Public */}
// //         < Route path="/" element={<Hero/>} />
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/register" element={<Register />} />

// //         {/* Admin */}
// //         <Route path="/admin/dashboard" element={
// //           <PrivateRoute allowedRoles={[ROLES.ADMIN]}><AdminDashboard /></PrivateRoute>
// //         } />
// //         <Route path="/admin/users" element={
// //           <PrivateRoute allowedRoles={[ROLES.ADMIN]}><UsersPage /></PrivateRoute>
// //         } />

// //         {/* Recruiter */}
// //         <Route path="/recruiter/dashboard" element={
// //           <PrivateRoute allowedRoles={[ROLES.RECRUITER]}><RecruiterDashboard /></PrivateRoute>
// //         } />
// //         <Route path="/recruiter/post-job" element={
// //           <PrivateRoute allowedRoles={[ROLES.RECRUITER]}><PostJob /></PrivateRoute>
// //         } />
// //         <Route path="/recruiter/applicants" element={
// //           <PrivateRoute allowedRoles={[ROLES.RECRUITER]}><Applicants /></PrivateRoute>
// //         } />

// //         {/* User */}
// //         <Route path="/home" element={
// //           <PrivateRoute allowedRoles={[ROLES.USER]}><Home /></PrivateRoute>
// //         } />

// //         {/* Fallback */}
// //         <Route path="/" element={<Navigate to="/login" replace />} />
// //         <Route path="*" element={<Navigate to="/login" replace />} />
// //       </Routes>
// //     </AuthProvider>
// //   </BrowserRouter>
// // );

// // export default App;

// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import PrivateRoute from './components/common/PrivateRoute';
// import { ROLES } from './utils/constants';
// import Hero from './components/common/Hero';

// // Auth pages

// import Login from './pages/auth/Login';
// import Register from './pages/auth/Register';

// // Admin pages
// import AdminDashboard from './pages/admin/Dashboard';
// import UsersPage from './pages/admin/Users';
// import RecentPost from './components/common/RecentPost';

// // Recruiter pages
// import RecruiterDashboard from './pages/recruiter/Dashboard';
// import PostJob from './pages/recruiter/PostJob';
// import Applicants from './pages/recruiter/Applicants';

// // User pages
// import Home from './pages/Home';

// const App = () => (
//   <BrowserRouter>
//     <AuthProvider>
//       <Routes>

//         {/* Hero Page */}
//         <Route path="/" element={<Hero />} />
//         <Route path="/RecentPost" element={<RecentPost />} />

//         {/* Auth */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* Admin */}
//         <Route
//           path="/admin/dashboard"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.ADMIN]}>
//               <AdminDashboard />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/admin/users"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.ADMIN]}>
//               <UsersPage />
//             </PrivateRoute>
//           }
//         />

//         {/* Recruiter */}
//         <Route
//           path="/recruiter/dashboard"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.RECRUITER]}>
//               <RecruiterDashboard />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/recruiter/post-job"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.RECRUITER]}>
//               <PostJob />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/recruiter/applicants"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.RECRUITER]}>
//               <Applicants />
//             </PrivateRoute>
//           }
//         />

//         {/* User */}
//         <Route
//           path="/home"
//           element={
//             <PrivateRoute allowedRoles={[ROLES.USER]}>
//               <Home />
//             </PrivateRoute>
//           }
//         />

//         {/* 404 */}
//         <Route path="*" element={<Navigate to="/" replace />} />

//       </Routes>
//     </AuthProvider>
//   </BrowserRouter>
// );

// export default App;
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import RedirectIfAuthenticated from './components/common/RedirectIfAuthenticated';
import { ROLES } from './utils/constants';
import Hero from './components/common/Hero';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import UsersPage from './pages/admin/Users';
import RecentPost from './components/common/RecentPost';

// Recruiter pages
import RecruiterDashboard from './pages/recruiter/Dashboard';
import PostJob from './pages/recruiter/PostJob';
import Applicants from './pages/recruiter/Applicants';
import ManageJobs from './pages/recruiter/ManageJobs';
import Shortlisted from './pages/recruiter/Shortlisted';
import Messages from './pages/recruiter/Messages';
import CompanyProfile from './pages/recruiter/CompanyProfile';
import RecruiterSettings from './pages/recruiter/Settings';

// User pages
import Home from './pages/Home';
import UserProfile from './pages/user/Profile';
import AppliedJobs from './pages/user/AppliedJobs';
import SavedJobs from './pages/user/SavedJobs';
import MyResume from './pages/user/Resume';
import Notifications from './pages/user/Notifications';
import UserSettings from './pages/user/Settings';

const RECRUITER = [ROLES.RECRUITER];
const USER = [ROLES.USER];
const ADMIN = [ROLES.ADMIN];

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/" element={<RedirectIfAuthenticated><Hero /></RedirectIfAuthenticated>} />
        <Route path="/login" element={<RedirectIfAuthenticated><Login /></RedirectIfAuthenticated>} />
        <Route path="/register" element={<RedirectIfAuthenticated><Register /></RedirectIfAuthenticated>} />
        <Route path="/RecentPost" element={<RecentPost />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<PrivateRoute allowedRoles={ADMIN}><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/users"     element={<PrivateRoute allowedRoles={ADMIN}><UsersPage /></PrivateRoute>} />

        {/* Recruiter */}
        <Route path="/recruiter/dashboard"     element={<PrivateRoute allowedRoles={RECRUITER}><RecruiterDashboard /></PrivateRoute>} />
        <Route path="/recruiter/post-job"      element={<PrivateRoute allowedRoles={RECRUITER}><PostJob /></PrivateRoute>} />
        <Route path="/recruiter/my-jobs"       element={<PrivateRoute allowedRoles={RECRUITER}><ManageJobs /></PrivateRoute>} />
        <Route path="/recruiter/applicants"    element={<PrivateRoute allowedRoles={RECRUITER}><Applicants /></PrivateRoute>} />
        <Route path="/recruiter/notifications" element={<PrivateRoute allowedRoles={RECRUITER}><Shortlisted /></PrivateRoute>} />
        <Route path="/recruiter/messages"      element={<PrivateRoute allowedRoles={RECRUITER}><Messages /></PrivateRoute>} />
        <Route path="/recruiter/profile"       element={<PrivateRoute allowedRoles={RECRUITER}><CompanyProfile /></PrivateRoute>} />
        <Route path="/recruiter/settings"      element={<PrivateRoute allowedRoles={RECRUITER}><RecruiterSettings /></PrivateRoute>} />

        {/* User */}
        <Route path="/home"                element={<PrivateRoute allowedRoles={USER}><Home /></PrivateRoute>} />
        <Route path="/home/profile"        element={<PrivateRoute allowedRoles={USER}><UserProfile /></PrivateRoute>} />
        <Route path="/home/applied-jobs"   element={<PrivateRoute allowedRoles={USER}><AppliedJobs /></PrivateRoute>} />
        <Route path="/home/saved-jobs"     element={<PrivateRoute allowedRoles={USER}><SavedJobs /></PrivateRoute>} />
        <Route path="/home/resume"         element={<PrivateRoute allowedRoles={USER}><MyResume /></PrivateRoute>} />
        <Route path="/home/notifications"  element={<PrivateRoute allowedRoles={USER}><Notifications /></PrivateRoute>} />
        <Route path="/home/settings"       element={<PrivateRoute allowedRoles={USER}><UserSettings /></PrivateRoute>} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;