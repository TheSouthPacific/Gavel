import { PencilOff } from 'lucide-react';

interface DeleteButtonProps {
  // link: string;
  customStyling?: string;
}

export function DeleteButton({ customStyling = "" }: DeleteButtonProps) {
  return (
    <button aria-label="Delete button" type="button" className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryred p-2.5 text-sm text-white hover:bg-secondaryred focus:outline-2 focus:outline-offset-2 focus:outline-primaryred active:bg-primaryred ${customStyling}`}>
      <PencilOff size={16} />
    </button>
  )
}
