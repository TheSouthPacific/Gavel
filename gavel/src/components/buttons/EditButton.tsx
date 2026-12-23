import { Pencil } from 'lucide-react';

interface EditButtonProps {
  onClick: () => void;
  customStyling?: string;
}

export function EditButton({ onClick, customStyling = "" }: EditButtonProps) {
  return (
    <button aria-label="Edit button" type="button" onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryamber p-2.5 text-sm text-white hover:bg-secondaryamber focus:outline-2 focus:outline-offset-2 focus:outline-primaryamber active:bg-secondaryamber ${customStyling}`}>
      <Pencil size={16} />
    </button>
  )
}
