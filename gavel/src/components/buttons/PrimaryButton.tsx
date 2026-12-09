interface PrimaryButtonProps {
  text: string;
  disabled: boolean;
  customStyling: string;
}

export function PrimaryButton({ text, customStyling, disabled } : PrimaryButtonProps) {
  return (
    <button className={`btn btn-primary bg-primary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60 ${customStyling}`} disabled={disabled}>
      {text}
    </button>
  )
}
