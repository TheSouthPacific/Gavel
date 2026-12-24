import { Info } from 'lucide-react';

interface InformationButtonProps {
  onClick: () => void;
  customStyling?: string;
}

export function InformationButton({ onClick, customStyling = "" }: InformationButtonProps) {
  return (
    <button aria-label="Information button" type="button" onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primarypurple p-2.5 text-sm text-white hover:bg-secondarypurple focus:outline-2 focus:outline-offset-2 focus:outline-primarypurple active:bg-secondarypurple ${customStyling}`}>
      <Info size={16} />
    </button>
  )
}
