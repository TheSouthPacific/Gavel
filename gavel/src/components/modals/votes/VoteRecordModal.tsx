import { useEffect, useRef, useState } from 'react';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { getVote } from '@/features/votes/informationVote';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { VotesRecordsTable } from '@/components/tables/votes/VotesRecordsTable';
import type { VoteChoice } from '@/utilities/votesUtilities';

interface VoteRecordModalProps {
  id: string | null;
  onClose: () => void;
}

export function VoteRecordModal({ id, onClose }: VoteRecordModalProps) {
  const [voteRecords, setVoteRecords] = useState<Record<string, VoteChoice>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleReset() {
    setVoteRecords({});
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

    async function loadVote() {
      setLoading(true);
      setError(false);
      setErrorMessage("");

      try {
        const [vote] = await getVote({ id: id! });
        if (cancelled) return;

        if (!vote) {
          setError(true);
          setErrorMessage(`Vote "${id}" could not be found.`);
          setLoading(false);
          return;
        }

        setVoteRecords(vote.records ?? {});
        setLoading(false);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(true);
        setErrorMessage(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    }

    void loadVote();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <dialog ref={dialogRef} aria-labelledby="voteRecordModalTitle" id="voteRecordModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteRecordForm" className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteRecordModalTitle" className="text-lg font-bold text-black">Vote Record</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please view vote records below</p>
          </div>
          <button type="button" aria-label="Close information vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading vote entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : (
          <div className="px-5 py-5">
            <VotesRecordsTable records={voteRecords} readOnly />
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
