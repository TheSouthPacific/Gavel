import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/interface/layout/app/AppLayout';
import { AuthLayout } from '@/interface/layout/login/AuthLayout';
import { Login } from '@/interface/pages/Login';
import { Dashboard } from '@/interface/pages/Dashboard';
// import { Formatter } from '@/interface/pages/Formatter';
import { Votes } from '@/interface/pages/Votes';
// import { Debates } from '@/interface/pages/Debates';
// import { Legislators } from '@/interface/pages/Legislators';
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
          // {
          //   path: '/formatter',
          //   element: <Formatter />,
          //   handle: { title: 'Formatter' },
          // },
          {
            path: '/votes',
            element: <Votes />,
            handle: { title: 'Votes' },
          },
          // {
          //   path: '/debates',
          //   element: <Debates />,
          //   handle: { title: 'Debates' },
          // },
          // {
          //   path: '/legislators',
          //   element: <Legislators />,
          //   handle: { title: 'Legislators' },
          // },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);
