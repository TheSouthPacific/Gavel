import { Navbar } from '@/interface/layout/app/Navbar';
import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { useDocumentTitle } from '@/utilities/useDocumentTitle';
import { Outlet } from 'react-router-dom';

export function AppLayout() {
  useDocumentTitle();

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <AlphaBanner />
      <div className="flex flex-col flex-1 md:flex-row min-h-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 min-h-0 overflow-hidden relative z-0 pb-20 md:pb-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
