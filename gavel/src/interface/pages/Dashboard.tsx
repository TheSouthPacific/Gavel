import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
// import { LoadingOverlay } from '@/interface/layout/LoadingOverlay'

export function Dashboard() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
      <Header title="Dashboard" />

      <div className="min-h-0 flex-1 overflow-y-auto md:border-border-subtle">
        {/* <LoadingOverlay text="Loading please wait.." /> */}
      </div>

      <Footer />
    </div>
  );
}
