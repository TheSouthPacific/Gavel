import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
// import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { Label } from '@/components/fields/Label';
import { Field } from '@/components/fields/Field';
import { Select } from '@/components/fields/Select';

export function Votes() {
  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Votes" />

      <div className="min-h-0 flex-1 overflow-y-auto gap-y-1.5 md:border-border-subtle">
        <div className="justify-between invisible md:visible md:flex md:flex-col md:w-60 md:h-full md:border-r border-border-subtle px-3 py-3 sm:px-4">
          <div className="md:flex md:flex-col gap-y-1.5">
            <Field placeholder="Please enter a vote title" name="title" id="title" type="text" customStyling="w-full" />
            <Field placeholder="Please enter a vote ID" name="id" id="id" type="text" customStyling="w-full" />
            <Select id="status" name="status" options={[
              { label: "Please choose a status", value: "", disabled: true },
              { label: "Open", value: "open" },
              { label: "Closed", value: "closed" }
            ]}/>
            <Label text="Please provide a start date:" htmlFor="startDate" />
            <Field name="startDate" id="startDate" type="date" customStyling="w-full" />
            <Label text="Please provide an end date:" htmlFor="endDate" />
            <Field name="endDate" id="endDate" type="date" customStyling="w-full" />
          </div>
          <div className="md:flex md:flex-row justify-between gap-x-1.5">
            <SecondaryButton text="Reset" disabled={false} customStyling="w-full" />
            <PrimaryButton text="Submit" disabled={false} customStyling="w-full" />
          </div>
        </div>
      </div>

      {/* <ConstructionOverlay /> */}

      <Footer />
    </div>
  );
}
