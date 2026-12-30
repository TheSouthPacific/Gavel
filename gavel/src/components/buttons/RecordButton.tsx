import { Vote } from 'lucide-react';

interface RecordButtonProps {
  onClick: () => void;
  customStyling?: string;
}

export function RecordButton({ onClick, customStyling = "" }: RecordButtonProps) {
  return (
    <button aria-label="Record button" type="button" onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryorange p-2.5 text-sm text-white hover:bg-secondaryorange focus:outline-2 focus:outline-offset-2 focus:outline-primaryorange active:bg-secondaryorange ${customStyling}`}>
      <Vote size={16} />
    </button>
  )
}
