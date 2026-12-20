import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { useState } from "react";

export function VoteAddModal() {
  return (
    <dialog aria-label="voteEditModal" id="voteEditModal" className="flex flex-col max-h-md max-w-md bg-white rounded-xl border border-border-subtle">
      <form id="voteEditForm">
        <div className="">
          <Field name="voteID" id="voteID" required type="text" />
          <Field name="voteTitle" id="voteTitle" required type="text" />
          <Select name="voteStatus" id="voteStatus" options={[
            { label: "Vote Status", value: "", disabled: true },
            { label: "Open", value: "open" },
            { label: "Closed", value: "closed" }
          ]}/>
        </div>
        <div className="">
          <Field name="voteStart" id="voteStart" required type="date" />
          <Field name="voteEnd" id="voteEnd" required type="date" />
        </div>
        <div className="">
          <Field name="voteTurnout" id="voteTurnout" required type="integer" />
          <Field name="voteNoVote" id="voteNoVote" required type="integer" />
          <Field name="voteAye" id="voteAye" required type="integer" />
          <Field name="voteNay" id="voteNay" required type="integer" />
          <Field name="voteAbstain" id="voteAbstain" required type="integer" />
        </div>
        <div className="">
          <PrimaryButton text="Submit" name="submitButton" form="votesSearchForm" type="submit" customStyling="" />
        </div>
      </form>
    </dialog>
  )
}
