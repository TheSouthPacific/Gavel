import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';

export function Dashboard() {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <Header title="Dashboard" />

      <div className="h-full w-full flex-1 border-r border-border-subtle min-h-0">
      </div>

      <Footer />
    </div>
  );
}
