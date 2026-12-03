import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/interface/layout/app/AppLayout';
import { AuthLayout } from '@/interface/layout/login/AuthLayout';
import { Dashboard } from '@/interface/pages/Dashboard';
import { Login } from '@/features/auth/Login';

export const router = createBrowserRouter([
  // Public auth routes
  {
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <Login />,
            handle: { title: "Login" },
          },
        ],
      },
    ],
  },

  // Protected routes
  {
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/",
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: "/dashboard",
            element: <Dashboard />,
            handle: { title: "Dashboard" },
          },
        ],
      },
    ],
  },

  // Catch-all fallback
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);
