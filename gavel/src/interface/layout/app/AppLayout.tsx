import { useState } from 'react';
import { Navbar } from '@/interface/layout/app/Navbar';
import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { useDocumentTitle } from '@/utilities/useDocumentTitle';
import { Outlet } from 'react-router-dom';
import { logout } from '@/features/auth/logout';
import { useAuth } from '@/features/auth/useAuth';

export function AppLayout() {
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const { devAuthBypass } = useAuth();

  useDocumentTitle();

  async function handleLogout() {
    setLogoutError(null);

    try {
      await logout();
    } catch (error: unknown) {
      console.error('Logout failed:', error);
      setLogoutError('Unable to log out. Please try again.');
    }
  }

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      <AlphaBanner />
      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        <Navbar onLogout={devAuthBypass ? undefined : handleLogout} />
        <main className="relative z-0 min-h-0 flex-1 overflow-x-hidden overflow-y-auto pb-20 md:pb-0">
          {logoutError && <p className="p-3 text-sm text-red-700" role="alert">{logoutError}</p>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
