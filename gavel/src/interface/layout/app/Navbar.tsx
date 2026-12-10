import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronRight, FolderCheck, FolderSymlink, LayoutGrid, LogOut, MessagesCircle, Newspaper, Pencil, PencilOff, PencilRuler, PencilSparkles, Presentation, Settings, Table2, UserRoundGroup, Vote } from 'lucide-react';

const navigation = [
  { title: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { title: 'Formatter', icon: PencilRuler, path: '/formatter', children: [
      { title: 'Gazette Formatter', path: '/formatter/gazette', icon: Newspaper },
      { title: 'Briefing Formatter', path: '/formatter/briefing', icon: Newspaper },
      { title: 'Discord Formatter', path: '/formatter/discord', icon: MessagesCircle },
      { title: 'SoA Formatter', path: '/formatter/soa', icon: Presentation },
      { title: 'Vote Formatter', path: '/formatter/vote', icon: Vote },
    ],
  },
  { title: 'Votes', icon: FolderCheck, path: '/votes', children: [
      { title: 'Spreadsheet', path: '/votes', icon: Table2 },
      { title: 'Add Vote', path: '/votes/add', icon: Pencil },
      { title: 'Edit Vote', path: '/votes/add', icon: PencilSparkles },
      { title: 'Delete Vote', path: '/votes/delete', icon: PencilOff },
    ],
  },
  { title: 'Debates', icon: FolderSymlink,path: '/debates', children: [
      { title: 'Spreadsheet', path: '/debates', icon: Table2 },
      { title: 'Add Debate', path: '/debates/add', icon: Pencil },
      { title: 'Edit Debate', path: '/debates/add', icon: PencilSparkles },
      { title: 'Delete Debate', path: '/debates/delete', icon: PencilOff },
    ],
  },
  { title: 'Legislators', icon: UserRoundGroup, path: '/legislators', children: [
      { title: 'Spreadsheet', path: '/legislators', icon: Table2 },
      { title: 'Add Legislator', path: '/debates/add', icon: Pencil },
      { title: 'Edit Legislator', path: '/debates/add', icon: PencilSparkles },
      { title: 'Delete Legislator', path: '/debates/delete', icon: PencilOff },
    ],
  },
];

interface NavbarProps {
  onLogout?: () => void;
  settingsPath?: string;
}

export function Navbar({ onLogout, settingsPath = '/settings' }: NavbarProps) {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(() =>
    navigation.find((item) => item.children && location.pathname.startsWith(`${item.path}/`))?.title ?? null,
  );

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-50 flex h-[calc(4rem+env(safe-area-inset-bottom))] items-stretch border-t border-border-subtle bg-surface pb-[env(safe-area-inset-bottom)] md:static md:h-full md:w-48 md:flex-col md:items-stretch md:border-r md:border-t-0 md:pb-0">
      <div className="hide-scrollbar flex h-full min-w-0 flex-1 items-stretch overflow-x-auto overscroll-x-contain px-2 md:h-auto md:min-h-0 md:w-full md:flex-1 md:flex-col md:items-stretch md:gap-2 md:overflow-x-hidden md:overflow-y-auto md:p-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const hasChildren = Boolean(item.children);
          const isOpen = openMenu === item.title;
          const submenuId = `submenu-${item.title.toLowerCase()}`;

          return (
            <div key={item.title} className="relative flex h-full shrink-0 items-center md:h-auto md:w-full md:flex-col md:items-stretch">
              <div className="flex h-full shrink-0 items-center md:h-auto md:w-full">
                <NavLink to={item.path} end={!hasChildren} onClick={() => setOpenMenu(null)} className={({ isActive }) => `flex h-full min-w-18 flex-col items-center justify-center gap-1 rounded-md px-2 text-[0.7rem] leading-tight transition-colors md:h-auto md:min-w-0 md:flex-1 md:flex-row md:justify-start md:gap-2 md:p-2 md:text-sm ${isActive ? 'bg-surface-hover font-semibold' : 'hover:bg-surface-hover'}`}>
                  <Icon className="size-5 shrink-0 md:size-4" />
                  <span className="max-w-20 truncate md:max-w-none">{item.title}</span>
                </NavLink>

                {hasChildren && (
                  <button type="button" onClick={() => setOpenMenu(isOpen ? null : item.title)} aria-label={`Toggle ${item.title} submenu`} aria-expanded={isOpen} aria-controls={submenuId} className="flex size-8 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-surface-hover md:absolute md:right-0">
                    <ChevronRight className={`size-4 transition-transform ${isOpen ? 'rotate-270 md:rotate-90' : 'rotate-90 md:rotate-0'}`} />
                  </button>
                )}
              </div>

              {hasChildren && (
                <>
                  <div id={submenuId} className={`hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:grid ${ isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0' }`}>
                    <div className="overflow-hidden">
                      <div className="mt-1 ml-2 flex flex-col gap-1">
                        {item.children?.map((child) => {
                          const ChildIcon = child.icon;

                          return (
                            <NavLink key={`${item.title}-${child.title}`} to={child.path} onClick={() => setOpenMenu(null)} className={({ isActive }) => `flex items-center gap-2 rounded-md px-2 py-2 text-xs transition-colors duration-200 ${isActive ? 'bg-surface-hover font-semibold' : 'hover:bg-surface-hover'}`}>
                              <ChildIcon className="size-3.5 shrink-0" />
                              <span className="truncate">{child.title}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className={`fixed inset-x-2 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] z-60 max-h-[60dvh] overflow-y-auto rounded-xl border border-border-subtle bg-surface p-2 shadow-lg md:hidden ${isOpen ? 'block' : 'hidden'}`}>
                    <p className="px-2 py-1 text-xs font-semibold text-text-main">{item.title}</p>
                    {item.children?.map((child) => {
                      const ChildIcon = child.icon;

                      return (
                        <NavLink key={`mobile-${item.title}-${child.title}`} to={child.path} onClick={() => setOpenMenu(null)} className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${isActive ? 'bg-surface-hover font-semibold' : 'hover:bg-surface-hover'}`}>
                          <ChildIcon className="size-4 shrink-0" />
                          <span>{child.title}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex h-full shrink-0 items-stretch gap-1 border-l border-border-subtle px-2 md:h-auto md:w-full md:mt-auto md:flex-col md:items-stretch md:gap-2 md:border-l-0 md:border-t md:p-4">
        <NavLink to={settingsPath} className={({ isActive }) => `flex h-full min-w-18 flex-col items-center justify-center gap-1 rounded-md px-2 text-[0.7rem] leading-tight transition-colors md:h-auto md:w-full md:min-w-0 md:flex-row md:justify-start md:gap-2 md:p-2 md:text-sm ${isActive ? 'bg-surface-hover font-semibold' : 'hover:bg-surface-hover'}`}>
          <Settings className="size-5 shrink-0 md:size-4" />
          <span className="max-w-20 truncate md:max-w-none">Settings</span>
        </NavLink>

        {onLogout && (
          <button type="button" onClick={onLogout} className="flex h-full min-w-18 flex-col items-center justify-center gap-1 rounded-md px-2 text-[0.7rem] leading-tight transition-colors hover:bg-surface-hover md:h-auto md:w-full md:min-w-0 md:flex-row md:justify-start md:gap-2 md:p-2 md:text-sm">
            <LogOut className="size-5 shrink-0 md:size-4" />
            <span className="max-w-20 truncate md:max-w-none">Logout</span>
          </button>
        )}
      </div>
    </nav>
  );
}
