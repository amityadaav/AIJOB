// Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import useAuth from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import Navbar from '../../components/common/Navbar';

// SVG Icon Components
const Icons = {
  User: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 21V19C20 16.8 18.2 15 16 15H8C5.8 15 4 16.8 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  Email: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Lock: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 11H5C3.9 11 3 11.9 3 13V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V13C21 11.9 20.1 11 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Eye: ({ show }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {show ? (
        <>
          <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </>
      ) : (
        <>
          <path d="M9.9 4.24C10.6 4.08 11.3 4 12 4C19 4 23 12 23 12C22.6 12.8 22.1 13.6 21.5 14.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M17.5 17.5C16 18.7 14.1 19.5 12 19.5C5 19.5 1 11.5 1 11.5C2.2 9.6 3.8 7.9 5.6 6.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 2L2 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </>
      )}
    </svg>
  ),
  Rocket: () => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 15L9 12L12 9L15 12L12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 20L10 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18 10L20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 10L4 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 4V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17.5 6.5L19 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.5 6.5L5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 20V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  JobSeeker: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 21V19C20 16.8 18.2 15 16 15H8C5.8 15 4 16.8 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M17 3.5L19 5.5L23 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Recruiter: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 9L12 3L21 9L12 15L3 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 10.5V15.5L12 20L19 15.5V10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 14L8 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 11.1V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Spinner: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4">
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
      </circle>
    </svg>
  ),
  Warning: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 8V12M12 16H12.01M3 12C3 13.1819 3.23279 14.3522 3.68508 15.4442C4.13738 16.5361 4.80031 17.5282 5.63604 18.364C6.47177 19.1997 7.46392 19.8626 8.55585 20.3149C9.64778 20.7672 10.8181 21 12 21C13.1819 21 14.3522 20.7672 15.4442 20.3149C16.5361 19.8626 17.5282 19.1997 18.364 18.364C19.1997 17.5282 19.8626 16.5361 20.3149 15.4442C20.7672 14.3522 21 13.1819 21 12C21 9.61305 20.0518 7.32387 18.364 5.63604C16.6761 3.94821 14.3869 3 12 3C9.61305 3 7.32387 3.94821 5.63604 5.63604C3.94821 7.32387 3 9.61305 3 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  Phone: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7294C21.7209 20.9845 21.5573 21.2136 21.352 21.4019C21.1467 21.5901 20.9042 21.7335 20.6407 21.8227C20.3772 21.9119 20.0984 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.7738 17.3147 6.72533 15.2662 5.19 12.85C3.49919 10.2514 2.44641 7.2931 2.12 4.21C2.0951 3.93223 2.12798 3.65398 2.21652 3.3909C2.30507 3.12783 2.4476 2.88556 2.6349 2.68011C2.8222 2.47466 3.05018 2.31055 3.30431 2.19804C3.55844 2.08554 3.83329 2.02724 4.111 2.02699H7.111C7.64716 2.0221 8.16619 2.20878 8.575 2.55102C8.98382 2.89327 9.25357 3.36633 9.331 3.89199C9.46408 4.85305 9.70944 5.79419 10.061 6.68999C10.1957 7.0425 10.2187 7.42797 10.1271 7.79375C10.0356 8.15953 9.83351 8.48664 9.55 8.73099L8.12 10.12C9.46689 12.4327 11.5873 14.5531 13.9 15.9L15.29 14.47C15.5344 14.1865 15.8615 13.9845 16.2273 13.893C16.5931 13.8015 16.9786 13.8244 17.331 13.959C18.2268 14.3106 19.168 14.556 20.129 14.689C20.6565 14.7677 21.1307 15.0405 21.4721 15.4528C21.8136 15.865 21.9975 16.3868 21.99 16.923L22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

const roles = [
  { 
    value: ROLES.USER, 
    icon: <Icons.JobSeeker />, 
    label: 'Job Seeker', 
  },
  { 
    value: ROLES.RECRUITER, 
    icon: <Icons.Recruiter />, 
    label: 'Recruiter', 
  },
];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    role: ROLES.USER,
    phone: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    
    if (name === 'password') {
      calculatePasswordStrength(value);
      // Clear confirm password error when password changes
      if (form.confirmPassword && value !== form.confirmPassword) {
        setError('Passwords do not match');
      } else if (form.confirmPassword && value === form.confirmPassword) {
        setError('');
      }
    }
    
    if (name === 'confirmPassword') {
      // Check password match
      if (form.password && value !== form.password) {
        setError('Passwords do not match');
      } else if (form.password && value === form.password) {
        setError('');
      }
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    setPasswordStrength(Math.min(strength, 4));
  };

  const getStrengthLabel = () => {
    const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    return labels[passwordStrength];
  };

  const getStrengthColor = () => {
    const colors = ['#ef4444', '#f59e0b', '#fbbf24', '#10b981', '#059669'];
    return colors[passwordStrength];
  };

  const validateForm = () => {
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    
    if (!form.name.trim()) {
      setError('Full name is required');
      return false;
    }
    
    if (!form.email.trim()) {
      setError('Email is required');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      // Remove confirmPassword from data sent to API
      const { confirmPassword, ...registerData } = form;
      const user = await register(registerData);
      
      if (user.role === ROLES.ADMIN) {
        navigate('/admin/dashboard');
      } else if (user.role === ROLES.RECRUITER) {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/home');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-page">
        <div className="auth-left">
          <div className="auth-hero">
            <div className="auth-hero-brand">
              <Icons.Rocket />
              Hire<span>Flow</span>
            </div>
            <h2>Start your journey with us</h2>
            <p>Join thousands of professionals finding their dream jobs and top talent every day.</p>
            <div className="auth-stats">
              <div className="auth-stat">
                <div className="auth-stat-value">50K+</div>
                <div className="auth-stat-label">Active Members</div>
              </div>
              <div className="auth-stat">
                <div className="auth-stat-value">3K+</div>
                <div className="auth-stat-label">Companies</div>
              </div>
              <div className="auth-stat">
                <div className="auth-stat-value">98%</div>
                <div className="auth-stat-label">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="auth-right">
          <div className="auth-form-container">
            <div className="form-header">
              <h1>Create account</h1>
            </div>
            
            {error && (
              <div className="auth-error-banner">
                <Icons.Warning />
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><Icons.User /></span>
                  <input 
                    className="input" 
                    type="text" 
                    name="name" 
                    placeholder="John Doe" 
                    value={form.name} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><Icons.Email /></span>
                  <input 
                    className="input" 
                    type="email" 
                    name="email" 
                    placeholder="john@example.com" 
                    value={form.email} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><Icons.Phone /></span>
                  <input 
                    className="input" 
                    type="tel" 
                    name="phone" 
                    placeholder="+1 234 567 8900" 
                    value={form.phone} 
                    onChange={handleChange} 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><Icons.Lock /></span>
                  <input 
                    className="input" 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    placeholder="Create a strong password" 
                    value={form.password} 
                    onChange={handleChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <Icons.Eye show={showPassword} />
                  </button>
                </div>
                
                {form.password && (
                  <div className="password-strength">
                    <div className="strength-bar-container">
                      <div 
                        className="strength-bar" 
                        style={{ 
                          width: `${(passwordStrength + 1) * 20}%`, 
                          backgroundColor: getStrengthColor(),
                          transition: 'all 0.3s ease'
                        }}
                      />
                    </div>
                    <span className="strength-text" style={{ color: getStrengthColor() }}>
                      Password strength: {getStrengthLabel()}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><Icons.Lock /></span>
                  <input 
                    className="input" 
                    type={showConfirmPassword ? "text" : "password"} 
                    name="confirmPassword" 
                    placeholder="Confirm your password" 
                    value={form.confirmPassword} 
                    onChange={handleChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Icons.Eye show={showConfirmPassword} />
                  </button>
                </div>
              </div>
              
              <div className="form-group">
                <div className="role-selector">
                  {roles.map((r) => (
                    <div
                      key={r.value}
                      className={`role-option${form.role === r.value ? ' selected' : ''}`}
                      onClick={() => setForm((f) => ({ ...f, role: r.value }))}
                    >
                      <div className="role-option-icon">{r.icon}</div>
                      <div className="role-option-label">{r.label}</div>
                      {form.role === r.value && (
                        <div className="role-check">
                          <Icons.CheckCircle />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? (
                  <>
                    <Icons.Spinner />
                    Creating account...
                  </>
                ) : (
                  <>
                    Start your journey
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
              <p className="auth-form-subtitle">
                Already have an account? <Link to="/login">Sign in</Link>
              </p>
              
              <div className="form-footer">
                <p className="terms-text">
                  By signing up, you agree to our 
                  <Link to="/terms"> Terms of Service</Link> and 
                  <Link to="/privacy"> Privacy Policy</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;