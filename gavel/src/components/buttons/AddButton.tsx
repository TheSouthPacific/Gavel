import { PencilSparkles } from 'lucide-react';

interface AddButtonProps {
  // link: string;
  customStyling?: string;
}

export function AddButton({ customStyling = "" }: AddButtonProps) {
  return (
    <button aria-label="Add button" type="button" className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primarygreen p-2.5 text-sm text-white hover:bg-secondarygreen focus:outline-2 focus:outline-offset-2 focus:outline-primarygreen active:bg-secondarygreen ${customStyling}`}>
      <PencilSparkles size={16} />
    </button>
  )
}
