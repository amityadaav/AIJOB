// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import './Login.css';
// import useAuth from '../../hooks/useAuth';
// import { ROLES } from '../../utils/constants';
// import Navbar from '../../components/common/Navbar';

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);
//     try {
//       const user = await login(form.email, form.password);
//       if (user.role === ROLES.ADMIN) navigate('/admin/dashboard');
//       else if (user.role === ROLES.RECRUITER) navigate('/recruiter/dashboard');
//       else navigate('/home');
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//     <Navbar/>
//      <div className="auth-page">
//       <div className="auth-left">
//         <div className="auth-hero">
//           <div className="auth-hero-brand">Hire<span>Flow</span></div>
//           <p>The modern recruitment platform connecting top talent with world-class companies.</p>
//           <div className="auth-stats">
//             <div className="auth-stat">
//               <div className="auth-stat-value">12K+</div>
//               <div className="auth-stat-label">Active Jobs</div>
//             </div>
//             <div className="auth-stat">
//               <div className="auth-stat-value">8K+</div>
//               <div className="auth-stat-label">Companies</div>
//             </div>
//             <div className="auth-stat">
//               <div className="auth-stat-value">95%</div>
//               <div className="auth-stat-label">Hired Rate</div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="auth-right">
//         <div className="auth-form-container">
//           <h1 className="auth-form-title">Welcome back</h1>
//           <p className="auth-form-subtitle">
//             Don't have an account? <Link to="/register">Sign up free</Link>
//           </p>
//           {error && <div className="auth-error-banner">{error}</div>}
//           <form onSubmit={handleSubmit}>
//             <div className="form-group">
//               <label className="form-label">Email address</label>
//               <input
//                 className="input"
//                 type="email"
//                 name="email"
//                 placeholder="you@example.com"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label className="form-label">Password</label>
//               <input
//                 className="input"
//                 type="password"
//                 name="password"
//                 placeholder="••••••••"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <button type="submit" className="auth-submit" disabled={loading}>
//               {loading ? 'Signing in...' : 'Sign In'}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//     </>
   
//   );
// };

// export default Login;

// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import './Login.css';
// import useAuth from '../../hooks/useAuth';
// import { ROLES } from '../../utils/constants';
// import Navbar from '../../components/common/Navbar';
// import RecruiterDashboard from '../recruiter/Dashboard';
// import UserDashboard from '../user/Dashboard';
// import HeroSection from '../../components/common/Hero';

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: '',
//     password: ''
//   });

//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm((f) => ({
//       ...f,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const user = await login(form.email, form.password);

//       // if (user.role === ROLES.ADMIN) {
//       //   navigate('/admin/dashboard');
//       // } else if (user.role === ROLES.RECRUITER) {
//       //   navigate('/recruiter/dashboard');
//       // } else if (user.role === ROLES.USER) {
//       //   navigate('/user/dashboard');
//       // }
//         if (!user) {
//     return <Hero />
//   }

//   // If role is user
//   if (user.role === "user") {
//     return <UserDashboard />
//   }

//   // If role is recruiter
//   if (user.role === "recruiter") {
//     return <RecruiterDashboard />
//   }

//   return <HeroSection />

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="login-page">

//         {/* Left Side */}
//         <div className="login-left">

//           <div className="login-badge">
//             ✨ FIND YOUR DREAM JOB
//           </div>

//           <h1>
//             Welcome Back <br />
//             To <span>HirePe</span>
//           </h1>

//           <p>
//             Connect with top companies and explore thousands
//             of opportunities around the world.
//           </p>

//           <div className="login-stats">

//             <div className="stat-card">
//               <h2>12K+</h2>
//               <span>Active Jobs</span>
//             </div>

//             <div className="stat-card">
//               <h2>8K+</h2>
//               <span>Companies</span>
//             </div>

//             <div className="stat-card">
//               <h2>95%</h2>
//               <span>Success Rate</span>
//             </div>

//           </div>

//         </div>

//         {/* Right Side */}
//         <div className="login-right">

//           <form className="login-form" onSubmit={handleSubmit}>

//             <h2>Sign In</h2>

//             {error && (
//               <div className="login-error">
//                 {error}
//               </div>
//             )}

//             <div className="input-group">
//               <label>Email Address</label>

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="you@example.com"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="input-group">
//               <label>Password</label>

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="••••••••"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <button
//               type="submit"
//               className="login-btn"
//               disabled={loading}
//             >
//               {loading ? 'Signing In...' : 'Sign In'}
//             </button>

//             <p className="login-subtitle">
//               Don’t have an account?
//               <Link to="/register"> Create Account</Link>
//             </p>

//           </form>

//         </div>

//       </div>
//     </>
//   );
// };

// export default Login;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import useAuth from '../../hooks/useAuth';
import Navbar from '../../components/common/Navbar';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);

      if (!user) {
        navigate('/');           // → HeroSection
      } else if (user.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else if (user.role === 'user') {
        navigate('/user/dashboard');
      } else {
        navigate('/');           // fallback → HeroSection
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-page">
        {/* Left Side */}
        <div className="login-left">
          <div className="login-badge">✨ FIND YOUR DREAM JOB</div>
          <h1>
            Welcome Back <br />
            To <span>HirePe</span>
          </h1>
          <p>
            Connect with top companies and explore thousands
            of opportunities around the world.
          </p>
          <div className="login-stats">
            <div className="stat-card">
              <h2>12K+</h2>
              <span>Active Jobs</span>
            </div>
            <div className="stat-card">
              <h2>8K+</h2>
              <span>Companies</span>
            </div>
            <div className="stat-card">
              <h2>95%</h2>
              <span>Success Rate</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="login-right">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Sign In</h2>
            {error && <div className="login-error">{error}</div>}
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
            <p className="login-subtitle">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;