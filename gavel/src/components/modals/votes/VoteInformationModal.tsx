import { useEffect, useRef, useState } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { X } from 'lucide-react';
import { getVote } from '@/features/votes/informationVote';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface VoteInformationModalProps {
  id: string | null;
  onClose: () => void;
}

export function VoteInformationModal({ id, onClose }: VoteInformationModalProps) {
  const [voteID, setVoteID] = useState("");
  const [voteStatus, setVoteStatus] = useState("");
  const [voteType, setVoteType] = useState("");
  const [voteTitle, setVoteTitle] = useState("");
  const [voteStart, setVoteStart] = useState("");
  const [voteEnd, setVoteEnd] = useState("");
  const [voteTurnout, setVoteTurnout] = useState(0);
  const [voteAbsent, setVoteAbsent] = useState(0);
  const [voteAbstain, setVoteAbstain] = useState(0);
  const [voteAye, setVoteAye] = useState(0);
  const [voteNay, setVoteNay] = useState(0);
  const [voteTheCakeistsTurnout, setVoteTheCakeistsTurnout] = useState(0);
  const [voteThePieistsTurnout, setVoteThePieistsTurnout] = useState(0);
  const [voteTheIceCreamistsTurnout, setVoteTheIceCreamistsTurnout] = useState(0);
  const [voteIndependentTurnout, setVoteIndependentTurnout] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleReset() {
    setVoteID("");
    setVoteStatus("");
    setVoteType("");
    setVoteTitle("");
    setVoteStart("");
    setVoteEnd("");
    setVoteTurnout(0);
    setVoteAbsent(0);
    setVoteAbstain(0);
    setVoteAye(0);
    setVoteNay(0);
    setVoteTheCakeistsTurnout(0);
    setVoteThePieistsTurnout(0);
    setVoteTheIceCreamistsTurnout(0);
    setVoteIndependentTurnout(0);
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

        setVoteID(vote.id);
        setVoteStatus(vote.status);
        setVoteType(vote.type);
        setVoteTitle(vote.title);
        setVoteStart(vote.start.toISOString().slice(0, 16));
        setVoteEnd(vote.end.toISOString().slice(0, 16));
        setVoteTurnout(vote.turnout);
        setVoteAbsent(vote.absent);
        setVoteAbstain(vote.abstain);
        setVoteAye(vote.aye);
        setVoteNay(vote.nay);
        setVoteTheCakeistsTurnout(vote.thecakeiststurnout);
        setVoteThePieistsTurnout(vote.thepieiststurnout);
        setVoteTheIceCreamistsTurnout(vote.theicecreamiststurnout);
        setVoteIndependentTurnout(vote.independentturnout);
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
    <dialog ref={dialogRef} aria-labelledby="voteInformationModalTitle"
      id="voteInformationModal"
      onClose={() => {setLoading(false); setError(false); setErrorMessage(""); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteInformationForm" className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteEditModalTitle" className="text-lg font-bold text-black">Information Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please view vote information below</p>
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
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Vote ID" htmlFor="informationVoteID" />
                  <Field name="informationVoteID" id="informationVoteID" title="Vote ID" required readOnly type="text" value={voteID} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Status" htmlFor="informationVoteStatus" />
                  <Field name="informationVoteStatus" id="informationVoteStatus" title="Vote Status" required readOnly type="text" value={voteStatus} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Type" htmlFor="informationVoteType" />
                  <Field name="informationVoteType" id="informationVoteType" title="Vote Type" required readOnly type="text" value={voteType} />
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label text="Vote title" htmlFor="informationVoteTitle" />
                <Field name="informationVoteTitle" id="informationVoteTitle" title="Vote Title" required readOnly type="text" value={voteTitle} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Start" htmlFor="informationVoteStart" />
                  <Field name="informationVoteStart" id="informationVoteStart" title="Vote Start" required readOnly type="datetime-local" value={voteStart} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="End" htmlFor="informationVoteEnd" />
                  <Field name="informationVoteEnd" id="informationVoteEnd" title="Vote End" required readOnly type="datetime-local" value={voteEnd} />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote totals</legend>
              <div className="grid gap-3 sm:grid-cols-5">
                {[
                  { label: 'Turnout', name: 'informationVoteTurnout', id: 'informationVoteTurnout', value: voteTurnout, setValue: setVoteTurnout },
                  { label: 'Absent', name: 'informationVoteAbsent', id: 'informationVoteAbsent', value: voteAbsent, setValue: setVoteAbsent },
                  { label: 'Abstain', name: 'informationVoteAbstain', id: 'informationVoteAbstain', value: voteAbstain, setValue: setVoteAbstain },
                  { label: 'Aye', name: 'informationVoteAye', id: 'informationVoteAye', value: voteAye, setValue: setVoteAye },
                  { label: 'Nay', name: 'informationVoteNay', id: 'informationVoteNay', value: voteNay, setValue: setVoteNay },
                ].map((field) => (
                  <div key={field.id} className="grid gap-1.5">
                    <Label text={field.label} htmlFor={field.id} />
                    <Field name={field.name} id={field.id} title={field.name} required readOnly type="integer" min="0" step="1" value={field.value.toString()} />
                  </div>
                ))}
              </div>
              <legend className="mb-1 text-sm font-semibold text-black">Caucus turnouts</legend>
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  { label: 'The Cakeists', name: 'informationVoteTheCakeistsTurnout', id: 'informationVoteTheCakeistsTurnout', value: voteTheCakeistsTurnout, setValue: setVoteTheCakeistsTurnout },
                  { label: 'The Pieists', name: 'informationVoteThePieistsTurnout', id: 'informationVoteThePieistsTurnout', value: voteThePieistsTurnout, setValue: setVoteThePieistsTurnout },
                  { label: 'The Ice Creamists', name: 'informationVoteTheIceCreamistsTurnout', id: 'informationVoteTheIceCreamistsTurnout', value: voteTheIceCreamistsTurnout, setValue: setVoteTheIceCreamistsTurnout },
                  { label: 'Tndependent', name: 'informationVoteIndependentTurnout', id: 'informationVoteIndependentTurnout', value: voteIndependentTurnout, setValue: setVoteIndependentTurnout },
                ].map((field) => (
                  <div key={field.id} className="grid gap-1.5">
                    <Label text={field.label} htmlFor={field.id} />
                    <Field name={field.name} id={field.id} title={field.name} required readOnly type="integer" min="0" step="1" value={field.value.toString()} />
                  </div>
                ))}
              </div>
            </fieldset>

            {/* <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote links</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Vote topic ID" htmlFor="editVoteVoteTopic" />
                  <Field name="voteVoteTopic" id="editVoteVoteTopic" title="Please enter the vote topic ID" placeholder="Please enter the vote topic ID" required type="integer" min="0" step="1" value={voteVoteTopic} onChange={(e) => setVoteVoteTopic(Number(e.target.value))} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Debate topic ID" htmlFor="editVoteDebateTopic" />
                  <Field name="voteDebateTopic" id="editVoteDebateTopic" title="Please enter the debate topic ID" placeholder="Please enter the debate topic ID" required type="integer" min="0" step="1" value={voteDebateTopic} onChange={(e) => setVoteDebateTopic(Number(e.target.value))} />
                </div>
              </div>
            </fieldset> */}
          </div>
        )}
      </form>
    </dialog>
  );
}
