import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user, loadingAuth } = useAuth();
  const location = useLocation();

  if (loadingAuth) {
    return (
      <div className="card">
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Memverifikasi sesi JWT...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="alert alert-error">
        <div>
          <strong>Akses Ditolak:</strong> Halaman ini hanya dapat diakses oleh {requiredRole}.
        </div>
      </div>
    );
  }

  return children;
}
