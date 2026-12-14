import { GridLoader } from "react-spinners";

interface LoadingOverlayProps{
  text: string;
}

export function LoadingOverlay({ text } : LoadingOverlayProps) {
  return (
    <div className="h-full w-full flex-1 flex flex-col items-center justify-center gap-2">
      <GridLoader />
      <p className="text-base">{text}</p>
    </div>
  )
}
