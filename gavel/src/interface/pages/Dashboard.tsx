import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay'

export function Dashboard() {
  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Dashboard" />

      <ConstructionOverlay />

      <Footer />
    </div>
  );
}
