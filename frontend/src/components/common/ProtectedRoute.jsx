import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import Loading from './Loading.jsx';

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, loading, isAuthenticated } = useContext(AuthContext);

  if (loading) return <Loading />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    );
  }

  return children;
}
