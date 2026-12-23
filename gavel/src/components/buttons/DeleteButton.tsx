import { PencilOff } from 'lucide-react';

interface DeleteButtonProps {
  modalID: string;
  entryID: string;
  customStyling?: string;
}

export function DeleteButton({ modalID, entryID, customStyling = "" }: DeleteButtonProps) {
  return (
    <button aria-label="Delete button" type="button" onClick={() => {
        const modal = document.getElementById(modalID) as HTMLDialogElement | null;
        if (!modal) return;
        modal.dataset.entryId = entryID;
        modal.dispatchEvent(new CustomEvent("vote-entry-id", { detail: entryID }));
        modal.showModal();
      }}
      className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryred p-2.5 text-sm text-white hover:bg-secondaryred focus:outline-2 focus:outline-offset-2 focus:outline-primaryred active:bg-primaryred ${customStyling}`}>
      <PencilOff size={16} />
    </button>
  );
}