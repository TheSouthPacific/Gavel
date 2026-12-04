import { useAuth } from '@/features/auth/useAuth';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, devAuthBypass } = useAuth();
  const name = devAuthBypass ? 'Development Mode Active' : user?.displayName ?? '';

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-subtle px-3 py-3 sm:px-4">
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <span className="max-w-[45%] truncate text-right text-xs font-bold sm:max-w-none sm:text-sm">{name}</span>
    </header>
  );
}
