import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { Outlet } from 'react-router-dom';
import { useDocumentTitle } from '@/utilities/useDocumentTitle';

export function AuthLayout() {
  useDocumentTitle();

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-linear-to-br from-primaryprimary to-secondaryprimary">
      <AlphaBanner />
      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center px-4">
        <Outlet />
      </div>
    </div>
  );
}
