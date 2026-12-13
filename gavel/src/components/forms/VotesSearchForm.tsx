import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { useState } from "react";

export function VotesSearchForm() {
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
    <form aria-label="Votes search form" id="votesSearchForm" onReset={handleReset} className="hidden md:flex min-h-0 min-w-0 flex-col justify-between border-border-subtle px-3 py-3 sm:px-4 md:overflow-y-auto md:border-r">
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
  )
}
