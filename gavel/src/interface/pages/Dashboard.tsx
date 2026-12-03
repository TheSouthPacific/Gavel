import { Footer } from '@/interface/layout/Footer';
import { Header } from '@/interface/layout/Header';

export function Dashboard() {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <Header title="Dashboard" />

      <div className="h-full w-full flex-1 border-r border-border-subtle min-h-0">
      </div>

      <Footer text="© 2026 The South Pacific. All rights reserved." />
    </div>
  );
}
