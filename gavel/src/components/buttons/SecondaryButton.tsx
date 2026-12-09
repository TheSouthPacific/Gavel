interface SecondaryButtonProps {
  text: string;
  name?: string;
  form?: string;
  type: "button" | "reset" | "submit"
  disabled?: boolean;
  customStyling?: string;
}

export function SecondaryButton({ text, name = "", form = "", type, customStyling = "", disabled = false } : SecondaryButtonProps) {
  return (
    <button className={`btn btn-primary bg-secondaryprimary hover:bg-secondarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-secondaryprimary active:bg-secondarysecondary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60 ${customStyling}`} name={name} form={form} type={type} disabled={disabled}>
      {text}
    </button>
  )
}
