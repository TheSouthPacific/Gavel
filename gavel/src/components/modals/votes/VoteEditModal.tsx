import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { editVote, getVote } from '@/features/votes/editVote';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';
import { formatUtcDatetimeLocal } from '@/utilities/votesUtilities';

interface VoteEditModalProps {
  id: string | null;
  onClose: () => void;
  onRefresh: () => void;
}

export function VoteEditModal({ id, onClose, onRefresh }: VoteEditModalProps) {
  // const [voteID, setVoteID] = useState("");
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
  const [voteVoteTopic, setVoteVoteTopic] = useState(0);
  const [voteDebateTopic, setVoteDebateTopic] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleReset() {
    // setVoteID("");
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
    setVoteVoteTopic(0);
    setVoteDebateTopic(0);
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
      setSuccess(false);

      try {
        const [vote] = await getVote({ id: id! });
        if (cancelled) return;

        if (!vote) {
          setError(true);
          setErrorMessage(`Vote "${id}" could not be found.`);
          setLoading(false);
          return;
        }

        // setVoteID(vote.id);
        setVoteStatus(vote.status);
        setVoteType(vote.type);
        setVoteTitle(vote.title);
        setVoteStart(formatUtcDatetimeLocal(vote.start));
        setVoteEnd(formatUtcDatetimeLocal(vote.end));
        setVoteTurnout(vote.turnout);
        setVoteAbsent(vote.absent);
        setVoteAbstain(vote.abstain);
        setVoteAye(vote.aye);
        setVoteNay(vote.nay);
        setVoteTheCakeistsTurnout(vote.thecakeiststurnout);
        setVoteThePieistsTurnout(vote.thepieiststurnout);
        setVoteTheIceCreamistsTurnout(vote.theicecreamiststurnout);
        setVoteIndependentTurnout(vote.independentturnout);
        setVoteVoteTopic(vote.votetopicid);
        setVoteDebateTopic(vote.debatetopicid);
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
      console.log('Submitting updated vote entry');
      await editVote(new FormData(event.currentTarget), { id: id! });
      console.log('Updated vote entry submitted');
      handleReset();
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      console.error('Error updating vote entry:', error);
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="voteEditModalTitle" id="voteEditModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteEditForm" onSubmit={handleSubmit} onReset={handleReset} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteEditModalTitle" className="text-lg font-bold text-black">Edit Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please amend vote information below</p>
          </div>
          <button type="button" aria-label="Close edit vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading / submitting vote entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="Updated vote entry successfully submitted." />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* <div className="grid gap-1.5">
                  <Label text="Vote ID" htmlFor="editVoteID" />
                  <Field name="editVoteID" id="editVoteID" title="Please enter an ID" placeholder="Please enter an ID" required readOnly type="text" value={voteID} onChange={(e) => setVoteID(e.target.value)} />
                </div> */}
                <div className="grid gap-1.5">
                  <Label text="Status" htmlFor="editVoteStatus" />
                  <Select name="editVoteStatus" id="editVoteStatus" title="Please select a vote status" required value={voteStatus} onChange={(e) => setVoteStatus(e.target.value)}
                    options={[
                      { label: "Select status", value: "", disabled: true },
                      { label: "At Vote", value: "At Vote" },
                      { label: "Passed", value: "Passed" },
                      { label: "Failed", value: "Failed" },
                    ]}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Type" htmlFor="editVoteType" />
                  <Select name="editVoteType" id="editVoteType" title="Please select a vote type" required value={voteType} onChange={(e) => setVoteType(e.target.value)}
                    options={[
                      { label: "Select type", value: "", disabled: true },
                      { label: "Standard", value: "Standard" },
                      { label: "Constitutional", value: "Constitutional" },
                      { label: "Appointment", value: "Appointment" },
                      { label: "Nomination", value: "Nomination" },
                    ]}
                  />
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label text="Vote title" htmlFor="editVoteTitle" />
                <Field name="editVoteTitle" id="editVoteTitle" title="Please enter a title" placeholder="Please enter a title" required type="text" value={voteTitle} onChange={(e) => setVoteTitle(e.target.value)} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Start" htmlFor="editVoteStart" />
                  <Field name="editVoteStart" id="editVoteStart" title="Please provide a start date and time (IN UTC!)" required type="datetime-local" value={voteStart} onChange={(e) => setVoteStart(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="End" htmlFor="editVoteEnd" />
                  <Field name="editVoteEnd" id="editVoteEnd" title="Please provide a end date and time (IN UTC!)" required type="datetime-local" value={voteEnd} onChange={(e) => setVoteEnd(e.target.value)} />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote totals</legend>
              <div className="grid gap-3 sm:grid-cols-5">
                {[
                  { label: 'Turnout', name: 'editVoteTurnout', id: 'editVoteTurnout', value: voteTurnout, setValue: setVoteTurnout },
                  { label: 'Absent', name: 'editVoteAbsent', id: 'editVoteAbsent', value: voteAbsent, setValue: setVoteAbsent },
                  { label: 'Abstain', name: 'editVoteAbstain', id: 'editVoteAbstain', value: voteAbstain, setValue: setVoteAbstain },
                  { label: 'Aye', name: 'editVoteAye', id: 'editVoteAye', value: voteAye, setValue: setVoteAye },
                  { label: 'Nay', name: 'editVoteNay', id: 'editVoteNay', value: voteNay, setValue: setVoteNay },
                ].map((field) => (
                  <div key={field.id} className="grid gap-1.5">
                    <Label text={field.label} htmlFor={field.id} />
                    <Field name={field.name} id={field.id} title="Please provide a value" required type="integer" min="0" step="1" value={field.value.toString()} onChange={(e) => field.setValue(Number(e.target.value))} />
                  </div>
                ))}
              </div>
              <legend className="mb-1 text-sm font-semibold text-black">Caucus turnouts</legend>
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  { label: 'The Cakeists', name: 'editVoteTheCakeistsTurnout', id: 'editVoteTheCakeistsTurnout', value: voteTheCakeistsTurnout, setValue: setVoteTheCakeistsTurnout },
                  { label: 'The Pieists', name: 'editVoteThePieistsTurnout', id: 'editVoteThePieistsTurnout', value: voteThePieistsTurnout, setValue: setVoteThePieistsTurnout },
                  { label: 'The Ice Creamists', name: 'editVoteTheIceCreamistsTurnout', id: 'editVoteTheIceCreamistsTurnout', value: voteTheIceCreamistsTurnout, setValue: setVoteTheIceCreamistsTurnout },
                  { label: 'Tndependent', name: 'editVoteIndependentTurnout', id: 'editVoteIndependentTurnout', value: voteIndependentTurnout, setValue: setVoteIndependentTurnout },
                ].map((field) => (
                  <div key={field.id} className="grid gap-1.5">
                    <Label text={field.label} htmlFor={field.id} />
                    <Field name={field.name} id={field.id} title="Please provide a value" required type="integer" min="0" step="1" value={field.value.toString()} onChange={(e) => field.setValue(Number(e.target.value))} />
                  </div>
                ))}
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote links</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Vote topic ID" htmlFor="editVoteVoteTopic" />
                  <Field name="editVoteVoteTopic" id="editVoteVoteTopic" title="Please enter the vote topic ID" placeholder="Please enter the vote topic ID" required type="integer" min="0" step="1" value={voteVoteTopic} onChange={(e) => setVoteVoteTopic(Number(e.target.value))} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Debate topic ID" htmlFor="editVoteDebateTopic" />
                  <Field name="editVoteDebateTopic" id="editVoteDebateTopic" title="Please enter the debate topic ID" placeholder="Please enter the debate topic ID" required type="integer" min="0" step="1" value={voteDebateTopic} onChange={(e) => setVoteDebateTopic(Number(e.target.value))} />
                </div>
              </div>
            </fieldset>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => { handleReset(); dialogRef.current?.close(); }} />
            <PrimaryButton text="Submit" name="submitButton" form="voteEditForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  );
}
