import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { addVote, getAddLegislatorsList } from '@/features/votes/addVote';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';
import type { SelectOptionProps } from '@/components/fields/Select';

interface VoteAddModalProps {
  onRefresh: () => void;
}

export function VoteAddModal({ onRefresh }: VoteAddModalProps) {
  const [voteID, setVoteID] = useState("");
  const [voteStatus, setVoteStatus] = useState("");
  const [voteType, setVoteType] = useState("");
  const [voteTitle, setVoteTitle] = useState("");
  const [voteStart, setVoteStart] = useState("");
  const [voteEnd, setVoteEnd] = useState("");
  const [voteAyes, setVoteAyes] = useState<SelectOptionProps[]>([]);
  const [voteNays, setVoteNays] = useState<SelectOptionProps[]>([]);
  const [voteAbstains, setVoteAbstains] = useState<SelectOptionProps[]>([]);
  const [voteVoteTopic, setVoteVoteTopic] = useState(0);
  const [voteDiscussionTopic, setVoteDiscussionTopic] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleReset() {
    setVoteID("");
    setVoteStatus("");
    setVoteType("");
    setVoteTitle("");
    setVoteStart("");
    setVoteEnd("");
    setVoteAyes([]);
    setVoteNays([]);
    setVoteAbstains([]);
    setVoteVoteTopic(0);
    setVoteDiscussionTopic(0);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialogRef.current;
    if (!modal) return;

    let cancelled = false;

    async function getLegislators() {
      setLoading(true);
      setError(false);
      setErrorMessage("");
      setSuccess(false);

      try {
        const options = await getAddLegislatorsList();
        if (cancelled) return;

        if (!options) {
          setError(true);
          setErrorMessage("There was an issue loading legislators");
          setLoading(false);
          return;
        }

        setVoteAyes(options);
        setVoteNays(options);
        setVoteAbstains(options);
        setLoading(false);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(true);
        setErrorMessage(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    }

    function handleToggle() {
      if (!modal) return;
      if (modal.open) void getLegislators();
    }

    if (modal.open) void getLegislators();
    modal.addEventListener("toggle", handleToggle);

    return () => {
      cancelled = true;
      modal.removeEventListener("toggle", handleToggle);
    };
  }, []);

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
      console.log('Submitting new vote entry');
      await addVote(new FormData(event.currentTarget));
      console.log('New vote entry submitted');
      handleReset();
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      console.error('Error adding vote entry:', error);
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="voteAddModalTitle" id="voteAddModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); handleReset();}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="voteAddForm" onSubmit={handleSubmit} onReset={handleReset} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="voteAddModalTitle" className="text-lg font-bold text-black">Add Vote</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please enter vote information below</p>
          </div>
          <button type="button" aria-label="Close add vote modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading... / Submitting vote entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="New vote entry successfully submitted." />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote information</legend>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="grid gap-1.5">
                  <Label text="Vote ID" htmlFor="addVoteID" />
                  <Field name="addVoteID" id="addVoteID" title="Please enter an ID" placeholder="Please enter an ID" required type="text" value={voteID} onChange={(e) => setVoteID(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Status" htmlFor="addVoteStatus" />
                  <Select name="addVoteStatus" id="addVoteStatus" title="Please select a vote status" required value={voteStatus} onChange={(e) => setVoteStatus(e.target.value)} options={[
                  { label: "Select status", value: "", disabled: true },
                  { label: "At Vote", value: "At Vote" },
                  { label: "Passed", value: "Passed" },
                  { label: "Failed", value: "Failed" }
                  ]}/>
                </div>
                <div className="grid gap-1.5">
                  <Label text="Type" htmlFor="addVoteType" />
                  <Select name="addVoteType" id="addVoteType" title="Please select a vote type" required value={voteType} onChange={(e) => setVoteType(e.target.value)} options={[
                  { label: "Select type", value: "", disabled: true },
                  { label: "Standard", value: "Standard" },
                  { label: "Constitutional", value: "Constitutional" },
                  { label: "Appointment", value: "Appointment" },
                  { label: "Nomination", value: "Nomination" },
                  ]}/>
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label text="Vote title" htmlFor="addVoteTitle" />
                <Field name="addVoteTitle" id="addVoteTitle" title="Please enter a title" placeholder="Please enter a title" required type="text" value={voteTitle} onChange={(e) => setVoteTitle(e.target.value)} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Start" htmlFor="addVoteStart" />
                  <Field name="addVoteStart" id="addVoteStart" title="Please provide a start date and time (IN UTC!)" required type="datetime-local" value={voteStart} onChange={(e) => setVoteStart(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="End" htmlFor="addVoteEnd" />
                  <Field name="addVoteEnd" id="addVoteEnd" title="Please provide a end date and time (IN UTC!)" required type="datetime-local" value={voteEnd} onChange={(e) => setVoteEnd(e.target.value)} />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote totals</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="grid gap-1.5">
                  <Label text="Vote ayes" htmlFor="addVoteAyes" />
                  <Select name="addVoteAyes" id="addVoteAyes" multiple options={voteAyes}></Select>
                </div>
                <div className="grid gap-1.5">
                  <Label text="Vote nays" htmlFor="addVoteNays" />
                  <Select name="addVoteNays" id="addVoteNays" multiple options={voteNays}></Select>
                </div>
                <div className="grid gap-1.5">
                  <Label text="Vote abstains" htmlFor="addVoteAbstains" />
                  <Select name="addVoteAbstains" id="addVoteAbstains" multiple options={voteAbstains}></Select>
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Vote links</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Vote topic ID" htmlFor="addVoteVoteTopic" />
                  <Field name="addVoteVoteTopic" id="addVoteVoteTopic" title="Please enter the vote topic ID" required type="integer" min="0" step="1" value={voteVoteTopic} onChange={(e) => setVoteVoteTopic(Number(e.target.value))} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Discussion topic ID" htmlFor="addVoteDiscussionTopic" />
                  <Field name="addVoteDiscussionTopic" id="addVoteDiscussionTopic" title="Please enter the discussion topic ID" required type="integer" min="0" step="1" value={voteDiscussionTopic} onChange={(e) => setVoteDiscussionTopic(Number(e.target.value))} />
                </div>
              </div>
            </fieldset>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => {handleReset(); dialogRef.current?.close()}} />
            <PrimaryButton text="Submit" name="submitButton" form="voteAddForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  )
}
