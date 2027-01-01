import { useEffect, useRef, useState } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { getDiscussion } from '@/features/discussions/informationDiscussion';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { formatTimestampLocalValue } from '@/utilities/votesUtilities';

interface DiscussionInformationModalProps {
  id: string | null;
  onClose: () => void;
}

export function DiscussionInformationModal({ id, onClose }: DiscussionInformationModalProps) {
  const [discussionID, setDiscussionID] = useState("");
  const [discussionStatus, setDiscussionStatus] = useState("");
  const [discussionTitle, setDiscussionTitle] = useState("");
  const [discussionStart, setDiscussionStart] = useState("");
  const [discussionEnd, setDiscussionEnd] = useState("");
  const [discussionTopicID, setDiscussionTopicID] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleReset() {
    setDiscussionID("");
    setDiscussionStatus("");
    setDiscussionTitle("");
    setDiscussionStart("");
    setDiscussionEnd("");
    setDiscussionTopicID(0);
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

      try {
        const [discussion] = await getDiscussion({ id: id! });
        if (cancelled) return;

        if (!discussion) {
          setError(true);
          setErrorMessage(`Discussion "${id}" could not be found.`);
          setLoading(false);
          return;
        }

        setDiscussionID(discussion.id);
        setDiscussionStatus(discussion.status);
        setDiscussionTitle(discussion.title);
        setDiscussionStart(formatTimestampLocalValue(discussion.start));
        setDiscussionEnd(formatTimestampLocalValue(discussion.end));
        setDiscussionTopicID(discussion.discussiontopicid);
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

  return (
    <dialog ref={dialogRef} aria-labelledby="discussionInformationModalTitle" id="discussionInformationModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="discussionInformationForm" className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="discussionInformationModalTitle" className="text-lg font-bold text-black">Discussion Information</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please view discussion information below</p>
          </div>
          <button type="button" aria-label="Close information discussion modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading discussion entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Discussion information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Discussion ID" htmlFor="informationDiscussionID" />
                  <Field name="informationDiscussionID" id="informationDiscussionID" title="Discussion ID" required readOnly type="text" value={discussionID} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Status" htmlFor="informationDiscussionStatus" />
                  <Field name="informationDiscussionStatus" id="informationDiscussionStatus" title="Discussion Status" required readOnly type="text" value={discussionStatus} />
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label text="Discussion title" htmlFor="informationDiscussionTitle" />
                <Field name="informationDiscussionTitle" id="informationDiscussionTitle" title="Discussion Title" required readOnly type="text" value={discussionTitle} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Start" htmlFor="informationDiscussionStart" />
                  <Field name="informationDiscussionStart" id="informationDiscussionStart" title="Discussion Start" required readOnly type="datetime-local" value={discussionStart} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="End" htmlFor="informationDiscussionEnd" />
                  <Field name="informationDiscussionEnd" id="informationDiscussionEnd" title="Discussion End" required readOnly type="datetime-local" value={discussionEnd} />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Discussion link</legend>
              <div className="grid gap-1.5">
                <Label text="Discussion topic ID" htmlFor="informationDiscussionDiscussionTopic" />
                <Field name="informationDiscussionDiscussionTopic" id="informationDiscussionDiscussionTopic" title="Discussion topic ID" required readOnly type="integer" min="0" step="1" value={discussionTopicID} />
              </div>
            </fieldset>
          </div>
        )}

        {!loading && !error && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => {handleReset(); dialogRef.current?.close()}} />
          </div>
        )}
      </form>
    </dialog>
  );
}
