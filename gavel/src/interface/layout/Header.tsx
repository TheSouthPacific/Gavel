interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="border-b border-border-subtle">
      <h1 className="p-4 text-3xl text-text-main font-bold">{title}</h1>
    </header>
  );
}
