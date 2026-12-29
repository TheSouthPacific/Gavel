import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { addDiscussion } from '@/features/discussions/addDiscussion';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';

interface DiscussionAddModalProps {
  onRefresh: () => void;
}

export function DiscussionAddModal({ onRefresh }: DiscussionAddModalProps) {
  const [discussionID, setDiscussionID] = useState("");
  const [discussionStatus, setDiscussionStatus] = useState("");
  const [discussionTitle, setDiscussionTitle] = useState("");
  const [discussionStart, setDiscussionStart] = useState("");
  const [discussionEnd, setDiscussionEnd] = useState("");
  const [discussionDiscussionTopic, setDiscussionDiscussionTopic] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleReset() {
    setDiscussionID("");
    setDiscussionStatus("");
    setDiscussionTitle("");
    setDiscussionStart("");
    setDiscussionEnd("");
    setDiscussionDiscussionTopic(0);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!error && !success) return;

    const timeoutID = window.setTimeout(() => {
      setError(false);
      setErrorMessage("");
      setLoading(false);
      setSuccess(false);
      dialogRef.current?.close();
    }, 10_000);

    return () => window.clearTimeout(timeoutID);
  }, [error, success]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setError(false);
      setErrorMessage("");
      setSuccess(false);
      setLoading(true);
      console.log('Submitting new discussion entry');
      await addDiscussion(new FormData(event.currentTarget));
      console.log('New discussion entry submitted');
      handleReset();
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      console.error('Error adding discussion entry:', error);
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="discussionAddModalTitle" id="discussionAddModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); handleReset();}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="discussionAddForm" onSubmit={handleSubmit} onReset={handleReset} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="discussionAddModalTitle" className="text-lg font-bold text-black">Add Discussion</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please enter discussion information below</p>
          </div>
          <button type="button" aria-label="Close add discussion modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Submitting new discussion entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="New discussion entry successfully submitted." />
        ) : (
          <div className="grid gap-5 px-5 py-5">
          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Discussion information</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label text="Discussion ID" htmlFor="addDiscussionID" />
                <Field name="addDiscussionID" id="addDiscussionID" title="Please enter an ID" placeholder="Please enter an ID" required type="text" value={discussionID} onChange={(e) => setDiscussionID(e.target.value)} />
              </div>
              <div className="grid gap-1.5">
                <Label text="Status" htmlFor="addDiscussionStatus" />
                <Select name="addDiscussionStatus" id="addDiscussionStatus" title="Please select a discussion status" required value={discussionStatus} onChange={(e) => setDiscussionStatus(e.target.value)} options={[
                  { label: "Select status", value: "", disabled: true },
                  { label: "Active", value: "Active" },
                  { label: "Inactive", value: "Inactive" }
                ]}/>
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label text="Discussion title" htmlFor="addDiscussionTitle" />
              <Field name="addDiscussionTitle" id="addDiscussionTitle" title="Please enter a title" placeholder="Please enter a title" required type="text" value={discussionTitle} onChange={(e) => setDiscussionTitle(e.target.value)} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label text="Start" htmlFor="addDiscussionStart" />
                <Field name="addDiscussionStart" id="addDiscussionStart" title="Please provide a start date and time" required type="datetime-local" value={discussionStart} onChange={(e) => setDiscussionStart(e.target.value)} />
              </div>
              <div className="grid gap-1.5">
                <Label text="End" htmlFor="addDiscussionEnd" />
                <Field name="addDiscussionEnd" id="addDiscussionEnd" title="Please provide a end date and time" required type="datetime-local" value={discussionEnd} onChange={(e) => setDiscussionEnd(e.target.value)} />
              </div>
            </div>
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-semibold text-black">Discussion link</legend>
            <div className="grid gap-4 sm:grid-cols-1">
              <div className="grid gap-1.5">
                <Label text="Discussion topic ID" htmlFor="addDiscussionDiscussionTopic" />
                <Field name="addDiscussionDiscussionTopic" id="addDiscussionDiscussionTopic" title="Please enter the discussion topic ID" required type="integer" min="0" step="1" value={discussionDiscussionTopic} onChange={(e) => setDiscussionDiscussionTopic(Number(e.target.value))} />
              </div>
            </div>
          </fieldset>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => {handleReset(); dialogRef.current?.close()}} />
            <PrimaryButton text="Submit" name="submitButton" form="discussionAddForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  )
}
