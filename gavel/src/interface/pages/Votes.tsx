import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
// import { LoadingOverlay } from '@/interface/layout/LoadingOverlay'
import { PrimaryButton } from '@/components/buttons/PrimaryButton'
import { SecondaryButton } from '@/components/buttons/SecondaryButton'
import { TextField } from '@/components/fields/TextField'

export function Votes() {
  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Votes" />

      <div className="min-h-0 flex-1 overflow-y-auto gap-y-1.5 md:border-border-subtle">
        <div className="justify-between invisible md:visible md:flex md:flex-col md:w-70 md:h-full md:border-r border-border-subtle px-3 py-3 sm:px-4">
          <div className="md:flex md:flex-col gap-y-1.5">
            <TextField placeholder="Please enter a vote title" name="title" required={false} type="text" />
            <TextField placeholder="Please enter a vote ID" name="ID" required={false} type="text" />
          </div>
          <div className="md:flex md:flex-col justify-between">
            <PrimaryButton text="Submit" />
            <SecondaryButton text="Reset" />
          </div>
        </div>
        <div className=""></div>
        {/* <LoadingOverlay text="Loading please wait.." /> */}
      </div>

      <Footer />
    </div>
  );
}
