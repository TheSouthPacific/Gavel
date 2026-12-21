import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { X } from 'lucide-react';
import { useRef } from 'react';

export function VoteAddModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <dialog ref={dialogRef} aria-labelledby="voteAddModalTitle" id="voteAddModal" className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40"
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <form id="voteAddForm" className="flex flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteAddModalTitle" className="text-lg font-bold text-black">Add Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Enter the vote details below.</p>
          </div>
          <button type="button" aria-label="Close add vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-surface-hover hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-primarygreen">
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-5 px-5 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label text="Vote ID" htmlFor="voteID" />
              <Field name="voteID" id="voteID" placeholder="A0000.00" required type="text" />
            </div>
            <div className="grid gap-1.5">
              <Label text="Status" htmlFor="voteStatus" />
              <Select name="voteStatus" id="voteStatus" required options={[
                { label: "Select status", value: "", disabled: true },
                { label: "At Vote", value: "At Vote" },
                { label: "Passed", value: "Passed" },
                { label: "Failed", value: "Failed" }
              ]}/>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label text="Vote title" htmlFor="voteTitle" />
            <Field name="voteTitle" id="voteTitle" placeholder="Enter a title" required type="text" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label text="Start date" htmlFor="voteStart" />
              <Field name="voteStart" id="voteStart" required type="date" />
            </div>
            <div className="grid gap-1.5">
              <Label text="End date" htmlFor="voteEnd" />
              <Field name="voteEnd" id="voteEnd" required type="date" />
            </div>
          </div>

          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Vote totals</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Turnout', name: 'voteTurnout', id: 'voteTurnout' },
                { label: 'No vote', name: 'voteNoVote', id: 'voteNoVote' },
                { label: 'Aye', name: 'voteAye', id: 'voteAye' },
                { label: 'Nay', name: 'voteNay', id: 'voteNay' },
                { label: 'Abstain', name: 'voteAbstain', id: 'voteAbstain' },
              ].map((field) => (
                <div key={field.id} className="grid gap-1.5">
                  <Label text={field.label} htmlFor={field.id} />
                  <Field name={field.name} id={field.id} placeholder="0" required type="integer" min="0" />
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
          <button type="button" onClick={() => dialogRef.current?.close()} className="rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-black hover:bg-surface-hover">
            Cancel
          </button>
          <PrimaryButton text="Add vote" name="submitButton" form="voteAddForm" type="submit" />
        </div>
      </form>
    </dialog>
  )
}
