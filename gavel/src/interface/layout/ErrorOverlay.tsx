import { TriangleExclamationPoint } from 'lucide-react';

interface ErrorOverlayProps{
  text: string;
}

export function ErrorOverlay({ text }: ErrorOverlayProps) {
  return (
    <div className="h-full w-full flex-1 flex flex-col items-center justify-center gap-2">
      <TriangleExclamationPoint size={64} />
      <p className="text-base">Oops, something went wrong!</p>
      <p className="text-base">{text}</p>
    </div>
  )
}
