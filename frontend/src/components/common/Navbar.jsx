// import React, { useContext, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";
// import { AuthContext } from "../../context/AuthContext";
// import {
//   FaUser,
//   FaBriefcase,
//   FaChartBar,
//   FaSignOutAlt,
//   FaBars,
//   FaTimes,
//   FaSearch,
// } from "react-icons/fa";

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   const handleProfileClick = () => {
//     if (!user) {
//       navigate("/login");
//     } else {
//       setOpenDropdown(!openDropdown);
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">

//         {/* Logo */}
//         <div className="logo">
//           <Link to="/">HirePe</Link>
//         </div>

//         {/* Center Links */}
//         <div className="nav-links">
//           <Link to="/" className="nav-link">Home</Link>
//           <Link to="/jobs" className="nav-link">Jobs</Link>
//           <Link to="/companies" className="nav-link">Companies</Link>
//           <Link to="/interview" className="nav-link">InterviewPre</Link>
//         </div>

//         {/* Right Section */}
//         <div className="nav-right">

//           {/* Profile */}
//           <div className="profile-section">
//             <div className="avatar" onClick={handleProfileClick}>
//               {user ? user.name?.charAt(0).toUpperCase() : <FaUser />}
//             </div>

//             {user && openDropdown && (
//               <div className="dropdown">
//                 <p onClick={() => navigate(`/${user.role}/dashboard`)}>
//                   <FaChartBar /> Dashboard
//                 </p>

//                 {user.role === "user" && (
//                   <p onClick={() => navigate("/user/profile")}>
//                     <FaUser /> Profile
//                   </p>
//                 )}

//                 {user.role === "recruiter" && (
//                   <p onClick={() => navigate("/recruiter/post-job")}>
//                     <FaBriefcase /> Post Job
//                   </p>
//                 )}

//                 <p className="logout" onClick={handleLogout}>
//                   <FaSignOutAlt /> Logout
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div
//             className="menu-icon"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <FaTimes /> : <FaBars />}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="mobile-menu">
//           <Link to="/">Home</Link>
//           <Link to="/jobs">Jobs</Link>
//           <Link to="/companies">Companies</Link>
//           <Link to="/interview">InterviewPre</Link>

//           {!user ? (
//             <Link to="/login">Login</Link>
//           ) : (
//             <button onClick={handleLogout}>Logout</button>
//           )}
//         </div>
//       )}
//     </nav>
    
//   );
// };

// export default Navbar;

import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { AuthContext } from "../../context/AuthContext";
import {
  FaUser,
  FaBriefcase,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

// ✅ Maps role → correct dashboard route (must match your App.jsx routes)
const DASHBOARD_ROUTES = {
  admin:     '/admin/dashboard',
  recruiter: '/recruiter/dashboard',
  user:      '/home',            // ← user dashboard is /home not /user/dashboard
};

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen]   = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setOpenDropdown(false);
    navigate('/');
  };

  const handleProfileClick = () => {
    if (!user) {
      navigate('/login');
    } else {
      setOpenDropdown((prev) => !prev);
    }
  };

  const goTo = (path) => {
    setOpenDropdown(false);
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          <Link to="/">HirePe</Link>
        </div>

        {/* Center Links */}
        <div className="nav-links">
          <Link to="/"          className="nav-link">Home</Link>
          <Link to="/RecentPost"      className="nav-link">Jobs</Link>
          <Link to="/companies" className="nav-link">Companies</Link>
          <Link to="/interview" className="nav-link">InterviewPre</Link>
        </div>

        {/* Right Section */}
        <div className="nav-right">

          {/* Profile Avatar + Dropdown */}
          <div className="profile-section" ref={dropdownRef}>

            <div className="avatar" onClick={handleProfileClick}>
              {user ? user.name?.charAt(0).toUpperCase() : <FaUser />}
            </div>

            {user && openDropdown && (
              <div className="dropdown">

                {/* Dashboard — correct path per role */}
                <p onClick={() => goTo(DASHBOARD_ROUTES[user.role] || '/home')}>
                  <FaChartBar /> Dashboard
                </p>

                {/* Profile — only for job seekers */}
                {user.role === 'user' && (
                  <p onClick={() => goTo('/user/profile')}>
                    <FaUser /> Profile
                  </p>
                )}

                {/* Post Job — only for recruiters */}
                {user.role === 'recruiter' && (
                  <p onClick={() => goTo('/recruiter/post-job')}>
                    <FaBriefcase /> Post Job
                  </p>
                )}

                <p className="logout" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </p>

              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="menu-icon" onClick={() => setIsMenuOpen((prev) => !prev)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/"          onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/jobs"      onClick={() => setIsMenuOpen(false)}>Jobs</Link>
          <Link to="/companies" onClick={() => setIsMenuOpen(false)}>Companies</Link>
          <Link to="/interview" onClick={() => setIsMenuOpen(false)}>InterviewPre</Link>

          {user && (
            <Link
              to={DASHBOARD_ROUTES[user.role] || '/home'}
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}

          {!user ? (
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
          ) : (
            <button onClick={handleLogout}>Logout</button>
          )}
        </div>
      )}

    </nav>
  );
};

export default Navbar;