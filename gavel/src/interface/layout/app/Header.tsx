import { useAuth } from '@/features/auth/useAuth';

const roleByEmailDomain: Record<string, string> = {
  'chair.gavel-tsp.web.app': 'Chair of the Assembly',
  'deputychair.gavel-tsp.web.app': 'Deputy Chair of the Assembly',
  'clerk.gavel-tsp.web.app': 'Clerk of the Assembly',
};

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, devAuthBypass } = useAuth();
  const email = user?.email;
  const name = devAuthBypass
    ? 'Development Mode Active'
    : email?.replace(/(?:@|\.)gavel-tsp\.web\.app$/i, '') ?? user?.displayName ?? '';
  const emailDomain = email?.slice(email.lastIndexOf('@') + 1).toLowerCase();
  const role = emailDomain ? roleByEmailDomain[emailDomain] : undefined;

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-subtle px-3 py-3 sm:px-4">
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <div className="flex max-w-[45%] flex-col items-end text-right sm:max-w-none">
        <span className="max-w-full truncate text-xs font-bold sm:text-sm">{name}</span>
        {role && <span className="max-w-full text-[0.7rem] sm:text-xs">{role}</span>}
      </div>
    </header>
  );
}
