import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/useAuth';

function AuthLoading() {
  return <div role="status" className="p-4 text-center">Checking sign-in status...</div>;
}

export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoading />;
  }

  if (!user) {
    const from = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to="/login" replace state={{ from }} />;
  }

  return <Outlet />;
}

export function PublicOnly() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoading />;
  }

  if (user) {
    const state = location.state as { from?: unknown } | null;
    const from = typeof state?.from === 'string' && state.from.startsWith('/') && !state.from.startsWith('//')
      ? state.from
      : '/dashboard';

    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}
