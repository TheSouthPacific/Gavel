import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/interface/layout/app/AppLayout';
import { AuthLayout } from '@/interface/layout/login/AuthLayout';
import { Login } from '@/interface/layout/login/Login';
import { Dashboard } from '@/interface/pages/Dashboard';
import { PublicOnly, RequireAuth } from '@/features/auth/RouteGuards';

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        element: <PublicOnly />,
        children: [
          {
            path: '/login',
            element: <Login />,
            handle: { title: 'Login' },
          },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/',
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: '/dashboard',
            element: <Dashboard />,
            handle: { title: 'Dashboard' },
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);
