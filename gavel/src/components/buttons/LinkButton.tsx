import { Link } from 'lucide-react';

interface LinkButtonProps {
  link: string;
  customStyling?: string;
}

export function LinkButton({ link, customStyling = "" }: LinkButtonProps) {
  return (
    <a className={`inline-flex items-center justify-center rounded-xl border border-transparent bg-primaryprimary p-2.5 text-sm text-white hover:bg-primarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-primaryprimary active:bg-primarysecondary ${customStyling}`} href={link} target="_blank" rel="noopener noreferrer">
      <Link size={16} />
    </a>
  )
}
