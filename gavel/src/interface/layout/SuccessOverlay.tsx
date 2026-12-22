import { Check } from 'lucide-react';

interface SuccessOverlayProps{
  text: string;
}

export function SuccessOverlay({ text }: SuccessOverlayProps) {
  return (
    <div className="h-full w-full flex-1 flex flex-col items-center justify-center gap-2">
      <Check size={64} />
      <p className="text-base">Looks good, action completed!</p>
      <p className="text-base">{text}</p>
    </div>
  )
}
