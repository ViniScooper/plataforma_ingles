import { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Box, CircularProgress } from '@mui/material';

export function PrivateRoute({ children, requiredRole = null }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  const isStaff = user.role === 'admin' || user.role === 'teacher';
  if (requiredRole === 'admin' && !isStaff) {
    return <Navigate to="/student" />;
  }
  if (requiredRole && requiredRole !== 'admin' && user.role !== requiredRole) {
    return isStaff ? <Navigate to="/admin" /> : <Navigate to="/student" />;
  }

  return children;
}
