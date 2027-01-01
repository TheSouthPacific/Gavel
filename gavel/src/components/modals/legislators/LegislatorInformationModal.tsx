import { useEffect, useRef, useState } from 'react';
import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { X } from 'lucide-react';
import { getLegislator } from '@/features/legislators/informationLegislator';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface LegislatorInformationModalProps {
  id: string | null;
  onClose: () => void;
}

export function LegislatorInformationModal({ id, onClose }: LegislatorInformationModalProps) {
  const [legislatorID, setLegislatorID] = useState("");
  const [legislatorForumUsername, setLegislatorForumUsername] = useState("");
  const [legislatorDiscordUsername, setLegislatorDiscordUsername] = useState("");
  const [legislatorMainNation, setLegislatorMainNation] = useState("");
  const [legislatorRegionNation, setLegislatorRegionNation] = useState("");
  const [legislatorCaucus, setLegislatorCaucus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
    const modal = dialogRef.current;
    if (!modal) return;

    if (!id) {
      if (modal.open) modal.close();
      return;
    }

    if (!modal.open) modal.showModal();
    let cancelled = false;

    async function loadLegislator() {
      setLoading(true);
      setError(false);
      setErrorMessage("");

      try {
        const [legislator] = await getLegislator({ id: id! });
        if (cancelled) return;

        if (!legislator) {
          setError(true);
          setErrorMessage(`Legislator "${id}" could not be found.`);
          setLoading(false);
          return;
        }

        setLegislatorID(legislator.legislatorid);
        setLegislatorForumUsername(legislator.forumusername);
        setLegislatorDiscordUsername(legislator.discordusername);
        setLegislatorMainNation(legislator.mainnation);
        setLegislatorRegionNation(legislator.regionnation);
        setLegislatorCaucus(legislator.caucus);
        setLoading(false);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(true);
        setErrorMessage(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    }

    void loadLegislator();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <dialog ref={dialogRef} aria-labelledby="legislatorInformationModalTitle" id="legislatorInformationModal" onClose={() => {setLoading(false); setError(false); setErrorMessage(""); handleReset(); onClose()}} className="fixed m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-border-subtle bg-white p-0 shadow-xl backdrop:bg-black/40" onClick={(event) => {if (event.target === event.currentTarget) dialogRef.current?.close()}}>
      <form id="legislatorInformationForm" className="flex min-h-80 flex-col">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <h2 id="legislatorInformationModalTitle" className="text-lg font-bold text-black">Legislator Information</h2>
            <p className="mt-0.5 text-sm text-gray-500">Please view legislator information below</p>
          </div>
          <button type="button" aria-label="Close legislator information modal" onClick={() => dialogRef.current?.close()} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-text-black hover:text-black focus:outline-2 focus:outline-offset-2 focus:outline-text-black">
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <LoadingOverlay text="Loading legislator entry..." />
        ) : error ? (
          <ErrorOverlay text={errorMessage} />
        ) : (
          <div className="grid gap-5 px-5 py-5">
            <fieldset className="grid gap-3">
              <legend className="mb-1 text-sm font-semibold text-black">Legislator information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator ID" htmlFor="informationLegislatorID" />
                  <Field name="informationLegislatorID" id="informationLegislatorID" title="Legislator ID" required readOnly type="text" value={legislatorID} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Caucus" htmlFor="informationLegislatorCaucus" />
                  <Field name="informationLegislatorCaucus" id="informationLegislatorCaucus" title="Legislator Caucus" required readOnly type="text" value={legislatorCaucus} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator Forum Username" htmlFor="informationLegislatorForumUsername" />
                  <Field name="informationLegislatorForumUsername" id="informationLegislatorForumUsername" title="Legislator Forum Username" required readOnly type="text" value={legislatorForumUsername} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Legislator Discord Username" htmlFor="informationLegislatorDiscordUsername" />
                  <Field name="informationLegislatorDiscordUsername" id="informationLegislatorDiscordUsername" title="Legislator Discord Username" required readOnly type="text" value={legislatorDiscordUsername} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label text="Legislator Main Nation" htmlFor="informationLegislatorMainNation" />
                  <Field name="informationLegislatorMainNation" id="informationLegislatorMainNation" title="Legislator Main Nation" required readOnly type="text" value={legislatorMainNation} />
                </div>
                <div className="grid gap-1.5">
                  <Label text="Legislator Region Nation" htmlFor="informationLegislatorRegionNation" />
                  <Field name="informationLegislatorRegionNation" id="informationLegislatorRegionNation" title="Legislator Region Nation" required readOnly type="text" value={legislatorRegionNation} />
                </div>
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
