import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { deleteVote } from '@/features/votes/deleteVote';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';

interface VoteDeleteDialogueProps {
  entryID: string | null;
  onClose: () => void;
  onRefresh: () => void;
}

export function VoteDeleteDialogue({ entryID, onClose, onRefresh }: VoteDeleteDialogueProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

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

  useEffect(() => {
    if (!error && !success) return;

    const timeoutID = window.setTimeout(() => {
      dialogRef.current?.close();
    }, 10_000);

    return () => window.clearTimeout(timeoutID);
  }, [error, success]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!entryID) return;

    try {
      setError(false);
      setErrorMessage("");
      setSuccess(false);
      setLoading(true);
      await deleteVote({ entryID });
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="voteDeleteDialogueTitle" id="voteDeleteDialogue" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteDeleteForm" onSubmit={handleSubmit} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteDeleteDialogueTitle" className="text-lg font-bold text-black">Delete Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please confirm this action below</p>
          </div>
          <button type="button" aria-label="Close delete vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Deleting desired vote entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="Desired vote entry successfully deleted" />
        ) : (
          <div className="flex items-center justify-center px-5 py-5 text-sm text-gray-700">
            <p>Are you sure you want to delete vote <span className="font-semibold text-black">{entryID}</span>?</p>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex items-center justify-center gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => dialogRef.current?.close()} />
            <PrimaryButton text="Confirm" name="confirmButton" form="voteDeleteForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  );
}
