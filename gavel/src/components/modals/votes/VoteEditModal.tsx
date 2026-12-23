import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';

interface VoteEditModalProps {
  entryID: string | null;
  onClose: () => void;
}

export function VoteEditModal({ entryID, onClose }: VoteEditModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialogRef.current;
    if (!modal) return;

    if (entryID) {
      if (!modal.open) modal.showModal();
    } else if (modal.open) {
      modal.close();
    }
  }, [entryID]);

  return (
    <dialog ref={dialogRef} aria-labelledby="voteEditModalTitle" id="voteEditModal" onClose={onClose} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteEditForm" className="flex flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteEditModalTitle" className="text-lg font-bold text-black">Edit Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please edit vote information below</p>
          </div>
          <button type="button" aria-label="Close edit vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-5 px-5 py-5">
          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Vote information</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label text="Vote ID" htmlFor="voteID" />
                <Field name="voteID" id="voteID" placeholder="Please enter a vote ID" required type="text" />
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
              <Field name="voteTitle" id="voteTitle" placeholder="Please edit the vote" required type="text" />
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
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Vote totals</legend>
            <div className="grid gap-3 sm:grid-cols-5">
              {[
                { label: 'Turnout', name: 'voteTurnout', id: 'voteTurnout' },
                { label: 'No vote', name: 'voteNoVote', id: 'voteNoVote' },
                { label: 'Abstain', name: 'voteAbstain', id: 'voteAbstain' },
                { label: 'Aye', name: 'voteAye', id: 'voteAye' },
                { label: 'Nay', name: 'voteNay', id: 'voteNay' },
              ].map((field) => (
                <div key={field.id} className="grid gap-1.5">
                  <Label text={field.label} htmlFor={field.id} />
                  <Field name={field.name} id={field.id} placeholder="0" required type="integer" min="0" />
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Vote links</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label text="Vote vote topic" htmlFor="voteVoteTopic" />
                <Field name="voteVoteTopic" id="voteVoteTopic" placeholder="Please edit the specific topic ID" required type="text" />
              </div>
              <div className="grid gap-1.5">
                <Label text="Vote debate topic" htmlFor="voteDebateTopic" />
                <Field name="voteDebateTopic" id="voteDebateTopic" placeholder="Please edit the specific topic ID" required type="text" />
              </div>
            </div>
          </fieldset>
        </div>

        <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
          <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => dialogRef.current?.close()} />
          <PrimaryButton text="Submit" name="submitButton" form="voteEditForm" type="submit" />
        </div>
      </form>
    </dialog>
  )
}
