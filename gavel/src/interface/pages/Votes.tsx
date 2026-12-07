import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
// import { LoadingOverlay } from '@/interface/layout/LoadingOverlay'

export function Votes() {
  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Votes" />

      <div className="min-h-0 flex-1 overflow-y-auto md:border-border-subtle">
        <div className="invisible md:visible md:w-70 md:h-full md:border-r border-border-subtle px-3 py-3 sm:px-4"></div>
        <div className=""></div>
        {/* <LoadingOverlay text="Loading please wait.." /> */}
      </div>

      <Footer />
    </div>
  );
}
