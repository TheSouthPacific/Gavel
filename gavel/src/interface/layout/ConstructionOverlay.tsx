import { Construction } from 'lucide-react';

export function ConstructionOverlay() {
  return (
    <div className="h-full w-full flex-1 flex flex-col items-center justify-center gap-2">
      <Construction size={64} />
      <p className="text-base">This page is currently under construction</p>
      <p className="text-base">Please check back later!</p>
    </div>
  )
}
