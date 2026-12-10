import { useAuth } from '@/features/auth/useAuth';

const roleBySuffix: Record<string, string> = {
  service: 'Service Account',
  chair: 'Chair of the Assembly',
  deputychair: 'Deputy Chair of the Assembly',
  clerk: 'Clerk of the Assembly',
}


interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, devAuthBypass } = useAuth();
  const email = user?.email;
  const emailLocalPart = email?.slice(0, email.indexOf('@'));
  const suffix = emailLocalPart?.match(/\.([^.]+)$/)?.[1]?.toLowerCase();
  const role =
    (suffix ? roleBySuffix[suffix] : undefined);
  const name = devAuthBypass
    ? 'Development Mode Active'
    : suffix && roleBySuffix[suffix]
      ? emailLocalPart?.replace(/\.[^.]+$/, '') ?? user?.displayName ?? ''
      : email?.replace(/(?:@|\.)gavel-tsp\.web\.app$/i, '') ?? user?.displayName ?? '';

  return (
    <header className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-subtle px-3 py-3 sm:px-4">
      <h1 className="min-w-0 text-2xl font-bold sm:text-3xl">{title}</h1>
      <div className="flex min-w-0 flex-col items-end text-right sm:max-w-[50%]">
        <span className="max-w-full truncate text-xs font-bold sm:text-sm">{name}</span>
        {role && <span className="max-w-full text-[0.7rem] sm:text-xs">{role}</span>}
      </div>
    </header>
  );
}
