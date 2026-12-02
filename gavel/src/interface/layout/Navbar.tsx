import { NavLink } from 'react-router-dom';

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `flex flex-col gap-y-1 items-center justify-center text-2xl transition-colors ${
    isActive ? 'text-primary' : 'text-text-main hover:text-primary-hover'
  }`;

export function Navbar() {
  return (
    <nav className="z-50 bg-surface grid grid-cols-3 h-20 border-border-subtle fixed bottom-0 left-0 right-0 border-t md:static md:flex md:flex-col md:h-full md:w-20 md:border-t-0 md:border-r md:gap-6 md:py-6">
      <NavLink to="/chats" viewTransition className={linkClassName}>
        <span className="text-sm">Dashboard</span>
      </NavLink>

      {/* <div className="hidden md:flex md:flex-col md:mt-auto md:gap-y-3 items-center justify-center">
        <button type="button" title="Logout" onClick={handleLogout} className="size-10 shrink-0 flex items-center justify-center text-surface bg-primary hover:bg-primary-hover active:bg-primary-active rounded-lg shadow-sm transition-colors">
          <LogOut className="size-4" />
        </button>
        <div className="size-10 rounded-full bg-surface-hover hidden" />
      </div> */}
    </nav>
  );
}
