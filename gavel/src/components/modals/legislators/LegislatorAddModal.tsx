import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { addLegislator } from '@/features/legislators/addLegislator';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';
import { SuccessOverlay } from '@/interface/layout/SuccessOverlay';

interface LegislatorAddModalProps {
  onRefresh: () => void;
}

export function LegislatorAddModal({ onRefresh }: LegislatorAddModalProps) {
  const [legislatorID, setLegislatorID] = useState("");
  const [legislatorForumUsername, setLegislatorForumUsername] = useState("");
  const [legislatorDiscordUsername, setLegislatorDiscordUsername] = useState("");
  const [legislatorMainNation, setLegislatorMainNation] = useState("");
  const [legislatorRegionNation, setLegislatorRegionNation] = useState("");
  const [legislatorCaucus, setLegislatorCaucus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleReset() {
    setLegislatorID("");
    setLegislatorForumUsername("");
    setLegislatorDiscordUsername("");
    setLegislatorMainNation("");
    setLegislatorRegionNation("");
    setLegislatorCaucus("");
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
      console.log('Submitting new legislator entry');
      await addLegislator(new FormData(event.currentTarget));
      console.log('New legislator entry submitted');
      handleReset();
      setLoading(false);
      setSuccess(true);
      onRefresh();
    } catch (error: unknown) {
      console.error('Error adding legislator entry:', error);
      setLoading(false);
      setSuccess(false);
      setError(true);
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="legislatorAddModalTitle" id="legislatorAddModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); setSuccess(false); handleReset();}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="legislatorAddForm" onSubmit={handleSubmit} onReset={handleReset} aria-busy={loading} className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="legislatorAddModalTitle" className="text-lg font-bold text-black">Add Legislator</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please enter legislator information below</p>
          </div>
          <button type="button" aria-label="Close add legislator modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Submitting new legislator entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : success ? (
          <SuccessOverlay text="New legislator entry successfully submitted." />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Legislator details</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator ID" htmlFor="addLegislatorID" />
                  <Field name="addLegislatorID" id="addLegislatorID" title="Please enter an ID" placeholder="Please enter an ID" required type="text" value={legislatorID} onChange={(e) => setLegislatorID(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Caucus" htmlFor="addLegislatorCaucus" />
                  <Select name="addLegislatorCaucus" id="addLegislatorCaucus" title="Please select a legislator caucus" required value={legislatorCaucus} onChange={(e) => setLegislatorCaucus(e.target.value)} options={[
                    { label: "Select caucus", value: "", disabled: true },
                    { label: "The Cakeists", value: "The Cakeists" },
                    { label: "The Pieists", value: "The Pieists" },
                    { label: "The Ice Creamists", value: "The Ice Creamists" },
                    { label: "Independent", value: "Independent" }
                  ]}/>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator Forum Username" htmlFor="addLegislatorForumUsername" />
                  <Field name="addLegislatorForumUsername" id="addLegislatorForumUsername" title="Please enter a forum username" placeholder="Please enter a forum username" required type="text" value={legislatorForumUsername} onChange={(e) => setLegislatorForumUsername(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Legislator Discord Username" htmlFor="addLegislatorDiscordUsername" />
                  <Field name="addLegislatorDiscordUsername" id="addLegislatorDiscordUsername" title="Please enter a discord username" placeholder="Please enter a discord username" required type="text" value={legislatorDiscordUsername} onChange={(e) => setLegislatorDiscordUsername(e.target.value)} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator Main Nation" htmlFor="addLegislatorMainNation" />
                  <Field name="addLegislatorMainNation" id="addLegislatorMainNation" title="Please enter a main nation" placeholder="Please enter a main nation" required type="text" value={legislatorMainNation} onChange={(e) => setLegislatorMainNation(e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Legislator Region Nation" htmlFor="addLegislatorRegionNation" />
                  <Field name="addLegislatorRegionNation" id="addLegislatorRegionNation" title="Please enter a region nation" placeholder="Please enter a region nation" required type="text" value={legislatorRegionNation} onChange={(e) => setLegislatorRegionNation(e.target.value)} />
                </div>
              </div>
            </fieldset>
          </div>
        )}

        {!loading && !error && !success && (
          <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
            <SecondaryButton text="Cancel" name="cancelButton" type="button" onClick={() => {handleReset(); dialogRef.current?.close()}} />
            <PrimaryButton text="Submit" name="submitButton" form="legislatorAddForm" type="submit" />
          </div>
        )}
      </form>
    </dialog>
  )
}
