interface SecondaryButtonProps {
  text: string;
  disabled: boolean;
  customStyling: string;
}

export function SecondaryButton({ text, customStyling, disabled } : SecondaryButtonProps) {
  return (
    <button className={`btn btn-secondary bg-secondary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60 ${customStyling}`} disabled={disabled}>
      {text}
    </button>
  )
}
