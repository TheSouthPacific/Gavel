import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutGrid, PencilRuler, FolderCheck, FolderSymlink, UserRoundGroup, Newspaper, MessagesCircle, Presentation, Vote, Table2, Pencil, PencilSparkles, PencilOff, ChevronRight } from 'lucide-react';

const navigation = [
  {
    title: 'Dashboard',
    icon: LayoutGrid,
    path: '/dashboard',
  },
  {
    title: 'Formatter',
    icon: PencilRuler,
    path: '/formatter',
    children: [
      {
        title: 'Gazette Formatter',
        path: '/formatter/gazette',
        icon: Newspaper,
      },
      {
        title: 'Briefing Formatter',
        path: '/formatter/briefing',
        icon: Newspaper,
      },
      {
        title: 'Discord Formatter',
        path: '/formatter/discord',
        icon: MessagesCircle,
      },
      {
        title: 'SoA Formatter',
        path: '/formatter/soa',
        icon: Presentation,
      },
      {
        title: 'Vote Formatter',
        path: '/formatter/vote',
        icon: Vote,
      },
    ],
  },
  {
    title: 'Votes',
    icon: FolderCheck,
    path: '/votes',
    children: [
      {
        title: 'Spreadsheet',
        path: '/votes',
        icon: Table2,
      },
      {
        title: 'Add Vote',
        path: '/votes/add',
        icon: Pencil,
      },
      {
        title: 'Edit Vote',
        path: '/votes/add',
        icon: PencilSparkles,
      },
      {
        title: 'Delete Vote',
        path: '/votes/delete',
        icon: PencilOff,
      },
    ],
  },
  {
    title: 'Debates',
    icon: FolderSymlink,
    path: '/debates',
    children: [
      {
        title: 'Spreadsheet',
        path: '/debates',
        icon: Table2,
      },
      {
        title: 'Add Debate',
        path: '/debates/add',
        icon: Pencil,
      },
      {
        title: 'Edit Debate',
        path: '/debates/add',
        icon: PencilSparkles,
      },
      {
        title: 'Delete Debate',
        path: '/debates/delete',
        icon: PencilOff,
      },
    ],
  },
  {
    title: 'Legislators',
    icon: UserRoundGroup,
    path: '/legislators',
    children: [
      {
        title: 'Spreadsheet',
        path: '/legislators',
        icon: Table2,
      },
      {
        title: 'Add Legislator',
        path: '/debates/add',
        icon: Pencil,
      },
      {
        title: 'Edit Legislator',
        path: '/debates/add',
        icon: PencilSparkles,
      },
      {
        title: 'Delete Legislator',
        path: '/debates/delete',
        icon: PencilOff,
      },
    ],
  },
];

export function Navbar() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(() => {
    return navigation.find(
      (item) =>
        item.children &&
        location.pathname.startsWith(item.path + '/')
    )?.title ?? null;
  });

  return (
    <nav className="z-50 bg-surface fixed bottom-0 left-0 right-0
      grid grid-cols-3 border-t border-border-subtle
      md:static md:flex md:flex-col md:h-full md:w-40
      md:border-t-0 md:border-r md:gap-3 md:p-4">

      {navigation.map((item) => {
        const Icon = item.icon;
        const isOpen = openMenu === item.title;
        const hasChildren = !!item.children;

        return (
          <div key={item.title} className="flex flex-col">

            <div className="flex items-center justify-between">

              <NavLink
                to={item.path}
                end={!hasChildren}
                className={({ isActive }) =>
                  `flex flex-1 items-center gap-2 rounded-md p-2
                  text-sm transition-colors
                  ${isActive
                    ? 'bg-surface-hover font-semibold'
                    : 'hover:bg-surface-hover'}`
                }
              >
                <Icon className="size-4 shrink-0" />
                <span>{item.title}</span>
              </NavLink>

              {hasChildren && (
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(isOpen ? null : item.title)
                  }
                  aria-label={`Toggle ${item.title} submenu`}
                  aria-expanded={isOpen}
                  className="rounded-md p-2 hover:bg-surface-hover
                    transition-colors"
                >
                  <ChevronRight
                    className={`size-4 transition-transform duration-300
                      ${isOpen ? 'rotate-90' : 'rotate-0'}`}
                  />
                </button>
              )}

            </div>

            {hasChildren && (
              <div
                className={`grid transition-[grid-template-rows,opacity]
                  duration-300 ease-in-out
                  ${isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <div className="mt-1 ml-2 flex flex-col gap-1">

                    {item.children.map((child) => {
                      const ChildIcon = child.icon;

                      return (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `flex items-center gap-2 rounded-md px-2 py-2
                            text-xs transition-colors duration-200
                            ${isActive
                              ? 'bg-surface-hover font-semibold'
                              : 'hover:bg-surface-hover'}`
                          }
                        >
                          <ChildIcon className="size-3.5 shrink-0" />
                          <span>{child.title}</span>
                        </NavLink>
                      );
                    })}

                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
