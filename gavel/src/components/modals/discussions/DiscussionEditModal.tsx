import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { editDiscussion, getDiscussion } from '@/features/discussions/editDiscussion';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';
import { formatTimestampLocalValue } from '@/utilities/votesUtilities';

interface DiscussionEditModalProps {
  id: string | null;
  onClose: () => void;
  onRefresh: () => void;
}

export function DiscussionEditModal({ id, onClose, onRefresh }: DiscussionEditModalProps) {
  // const [discussionID, setDiscussionID] = useState("");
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
    // setDiscussionID("");
    setDiscussionStatus("");
    setDiscussionTitle("");
    setDiscussionStart("");
    setDiscussionEnd("");
    setDiscussionDiscussionTopic(0);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialogRef.current;
    if (!modal) return;

    if (!id) {
      if (modal.open) modal.close();
      return;
    }

    if (!modal.open) modal.showModal();
    let cancelled = false;

    async function loadDiscussion() {
      setLoading(true);
      setError(false);
      setErrorMessage("");
      setSuccess(false);

      try {
        const [discussion] = await getDiscussion({ id: id! });
        if (cancelled) return;

        if (!discussion) {
          setError(true);
          setErrorMessage(`Discussion "${id}" could not be found.`);
          setLoading(false);
          return;
        }

        // setDiscussionID(discussion.id);
        setDiscussionStatus(discussion.status);
        setDiscussionTitle(discussion.title);
        setDiscussionStart(formatTimestampLocalValue(discussion.start));
        setDiscussionEnd(formatTimestampLocalValue(discussion.end));
        setDiscussionDiscussionTopic(discussion.discussiontopicid);
        setLoading(false);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(true);
        setErrorMessage(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    }

    void loadDiscussion();

    return () => {
      cancelled = true;
    };
  }, [id]);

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
      console.log('Submitting updated discussion entry');
      await editDiscussion(new FormData(event.currentTarget), { id: id! });
      console.log('Updated discussion entry submitted');
      handleReset();
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      console.error('Error updating discussion entry:', error);
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="discussionEditModalTitle" id="discussionEditModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="discussionEditForm" onSubmit={handleSubmit} onReset={handleReset} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="discussionEditModalTitle" className="text-lg font-bold text-black">Edit Discussion</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please amend discussion information below</p>
          </div>
          <button type="button" aria-label="Close edit discussion modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading / submitting discussion entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="Updated discussion entry successfully submitted." />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Discussion information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* <div className="grid gap-1.5">
                  <Label text="Discussion ID" htmlFor="editDiscussionID" />
                  <Field name="editDiscussionID" id="editDiscussionID" title="Please enter an ID" placeholder="Please enter an ID" required readOnly type="text" value={discussionID} onChange={(e) => setDiscussionID(e.target.value)} />
                </div> */}
                <div className="grid gap-1.5">
                  <Label text="Status" htmlFor="editDiscussionStatus" />
                  <Select name="editDiscussionStatus" id="editDiscussionStatus" title="Please select a discussion status" required value={discussionStatus} onChange={(e) => setDiscussionStatus(e.target.value)} options={[
                    { label: "Select status", value: "", disabled: true },
                    { label: "Active", value: "Active" },
                    { label: "Inactive", value: "Inactive" }
                  ]}/>
                </div>
                <div className="grid gap-1.5">
                  <Label text="Discussion title" htmlFor="editDiscussionTitle" />
                  <Field name="editDiscussionTitle" id="editDiscussionTitle" title="Please enter a title" placeholder="Please enter a title" required type="text" value={discussionTitle} onChange={(e) => setDiscussionTitle(e.target.value)} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Start" htmlFor="editDiscussionStart" />
                  <Field name="editDiscussionStart" id="editDiscussionStart" title="Please provide a start date and time" required type="datetime-local" value={discussionStart} onChange={(e) => setDiscussionStart(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="End" htmlFor="editDiscussionEnd" />
                  <Field name="editDiscussionEnd" id="editDiscussionEnd" title="Please provide a end date and time" required type="datetime-local" value={discussionEnd} onChange={(e) => setDiscussionEnd(e.target.value)} />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Discussion links</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Discussion topic ID" htmlFor="editDiscussionDiscussionTopic" />
                  <Field name="editDiscussionDiscussionTopic" id="editDiscussionDiscussionTopic" title="Please enter the discussion topic ID" placeholder="Please enter the discussion topic ID" required type="integer" min="0" step="1" value={discussionDiscussionTopic} onChange={(e) => setDiscussionDiscussionTopic(Number(e.target.value))} />
                </div>
              </div>
            </fieldset>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => { handleReset(); dialogRef.current?.close(); }} />
            <PrimaryButton text="Submit" name="submitButton" form="discussionEditForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  );
}
