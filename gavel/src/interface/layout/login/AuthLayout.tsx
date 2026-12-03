import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { Outlet } from 'react-router-dom';
import { useDocumentTitle } from '@/utilities/useDocumentTitle';

export function AuthLayout() {
  useDocumentTitle();

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-linear-to-br from-primary to-secondary">
      <AlphaBanner />
      <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-0">
        <Outlet />
      </div>
    </div>
  );
}
