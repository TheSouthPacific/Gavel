import { Link } from 'lucide-react';

interface LinkButtonProps {
  link: string;
  type: 'Vote' | 'Discussion';
  customStyling?: string;
}

export function LinkButton({ link,  type, customStyling = "" }: LinkButtonProps) {
  return (
    <button aria-label={`${type} topic button`} type="button" onClick={() => window.open(link, '_blank')} className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryprimary p-2.5 text-sm text-white hover:bg-primarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-primaryprimary active:bg-primarysecondary ${customStyling}`}>
      <Link size={16} />
    </button>
  )
}
