import { Outlet } from 'react-router-dom';
import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { useDocumentTitle } from '@/utilities/useDocumentTitle';

export function AuthLayout() {
  useDocumentTitle();

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-linear-to-br from-[#109AED] to-[#FF9900]">
      <AlphaBanner />
      <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-0">
        <div className="w-full max-w-md bg-surface p-6 rounded-xl shadow-md border border-border-subtle">
          <div className="mb-6 text-center">
            <h1 className="text-3xl text-text-main font-bold">Gavel</h1>
            <p className="text-sm text-text-main">Welcome back, come on in!</p>
          </div>
          <Outlet />
          <footer className="mt-8 text-center text-xs text-text-main">
            © 2026 The South Pacific. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
