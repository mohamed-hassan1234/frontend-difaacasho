import { Navigate } from 'react-router-dom';

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const storedRole = localStorage.getItem('role');

  if (token) {
    return <Navigate to={storedRole === 'admin' ? '/dashboard' : '/'} replace />;
  }

  return children;
};

export default PublicRoute;