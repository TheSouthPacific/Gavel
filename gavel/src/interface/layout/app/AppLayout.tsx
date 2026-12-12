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
    <div className="flex h-dvh w-full flex-col overflow-hidden">
      <AlphaBanner />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        <Navbar onLogout={devAuthBypass ? undefined : handleLogout} />
        <main className="page-content relative z-0 min-h-0 min-w-0 flex-1 overflow-hidden pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
          {logoutError && <p className="p-3 text-sm text-primaryred" role="alert">{logoutError}</p>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
