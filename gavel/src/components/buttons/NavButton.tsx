import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface NavButtonProps {
  icon: LucideIcon;
  label: string;
  to?: string;
  end?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

const buttonClasses = 'flex h-full min-w-18 flex-col items-center justify-center gap-1 rounded-md px-2 text-[0.7rem] leading-tight transition-colors md:h-auto md:min-w-0 md:flex-row md:justify-start md:gap-2 md:p-2 md:text-sm';

export function NavButton({ icon: Icon, label, to, end, fullWidth = false, onClick }: NavButtonProps) {
  const content = (
    <>
      <Icon className="size-5 shrink-0 md:size-4" />
      <span className="max-w-20 truncate md:max-w-none">{label}</span>
    </>
  );

  if (to) {
    return (
      <NavLink to={to} viewTransition end={end} onClick={onClick} className={({ isActive }) => `${buttonClasses} ${fullWidth ? 'md:w-full' : 'md:flex-1'} ${isActive ? 'bg-surface-hover font-semibold' : 'hover:bg-surface-hover'}`}>
        {content}
      </NavLink>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${buttonClasses} ${fullWidth ? 'md:w-full' : 'md:flex-1'} hover:bg-surface-hover`}>
      {content}
    </button>
  );
}