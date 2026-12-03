import { AlphaBanner } from '@/interface/layout/AlphaBanner';
import { Login } from '@/interface/layout/login/Login'
import { useDocumentTitle } from '@/utilities/useDocumentTitle';

export function AuthLayout() {
  useDocumentTitle();

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-linear-to-br from-[#109AED] to-[#FF9900]">
      <AlphaBanner />
      <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-0">
        <Login />
      </div>
    </div>
  );
}
