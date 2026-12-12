import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
// import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { Label } from '@/components/fields/Label';
import { Field } from '@/components/fields/Field';
import { Select } from '@/components/fields/Select';
import { useState } from "react";

const tableHeaders = ["ID", "Title", "Type", "Status", "Start", "End", "Turnout", "Aye", "Nay", "Abstain", "Did Not Vote", "Vote Topic", "Debate Topic"]

export function Votes() {
  const [voteTitle, setVoteTitle] = useState("");
  const [voteID, setVoteID] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  function handleReset() {
    setVoteTitle("");
    setVoteID("");
    setStartDate("");
    setEndDate("");
  }

  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Votes" />

      <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[12rem_minmax(0,1fr)] md:overflow-hidden">
        <form aria-label="Votes search form" id="votesSearchForm" onReset={handleReset} className="hidden min-h-0 min-w-0 flex-col justify-between border-border-subtle px-3 py-3 sm:px-4 md:flex md:overflow-y-auto md:border-r">
          <div className="md:flex md:flex-col gap-y-7.5">
            <div className="md:flex md:flex-col gap-y-1.5">
              <Field placeholder="Vote Title" name="title" id="title" type="text" value={voteTitle} onChange={(e) => setVoteTitle(e.target.value)} />
              <Field placeholder="Vote ID" name="id" id="id" type="text" value={voteID} onChange={(e) => setVoteID(e.target.value)} />
              <Select id="status" name="status" options={[
                { label: "Vote Status", value: "", disabled: true },
                { label: "Open", value: "open" },
                { label: "Closed", value: "closed" }
              ]}/>
            </div>
            <div className="md:flex md:flex-col gap-y-1.5">
              <Label text="Start Date:" htmlFor="startDate" />
              <Field name="startDate" id="startDate" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              <Label text="End Date:" htmlFor="endDate" />
              <Field name="endDate" id="endDate" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>
          <div className="md:flex md:flex-row justify-between gap-x-1.5">
            <SecondaryButton text="Reset" name="resetButton" form="votesSearchForm" type="reset" customStyling="w-full" />
            <PrimaryButton text="Submit" name="submitButton" form="votesSearchForm" type="submit" customStyling="w-full" />
          </div>
        </form>

        <div className="min-h-0 min-w-0 overflow-x-auto overflow-y-hidden px-3 py-3 sm:px-4 md:overflow-auto">
          <table aria-label="Votes table" className="w-full h-full min-w-6xl table-auto border-separate border-spacing-0 rounded-xl border text-sm">
            <thead>
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header} className="border-b px-3 py-2.5 text-left">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="align-top">
                <td className="px-3 py-2.5">A0000.00</td>
                <td className="px-3 py-2.5">Test Vote Entry</td>
                <td className="px-3 py-2.5">Test</td>
                <td className="px-3 py-2.5"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* <ConstructionOverlay /> */}

      <Footer />
    </div>
  );
}
