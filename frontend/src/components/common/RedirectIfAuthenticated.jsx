import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from './Loader';

const RedirectIfAuthenticated = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader overlay />;

  if (!user) return children; // not logged in → show the public page

  // logged in → redirect to their dashboard
  if (user.role === 'admin')     return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'recruiter') return <Navigate to="/recruiter/dashboard" replace />;
  if (user.role === 'user')      return <Navigate to="/home" replace />;

  return children; // fallback
};

export default RedirectIfAuthenticated;