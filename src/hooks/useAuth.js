import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export const useAuth = (requiredRole = null) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const storedRole = localStorage.getItem('role');
  
  const { user, loading: userLoading } = useSelector(state => state.user);
  const { profile, loading: adminLoading } = useSelector(state => state.admin);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (requiredRole && storedRole !== requiredRole) {
      navigate('/unauthorized');
      return;
    }
  }, [token, storedRole, requiredRole, navigate]);

  return {
    isAuthenticated: !!token,
    role: storedRole,
    user: storedRole === 'admin' ? profile : user,
    loading: userLoading || adminLoading
  };
};

export default useAuth;