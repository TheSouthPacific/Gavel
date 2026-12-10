interface PrimaryButtonProps {
  text: string;
  name?: string;
  form?: string;
  type: "button" | "reset" | "submit"
  disabled?: boolean;
  customStyling?: string;
}

export function PrimaryButton({ text, name = "", form = "", type, customStyling = "", disabled = false } : PrimaryButtonProps) {
  return (
    <button className={`box-border rounded-xl border border-transparent bg-primaryprimary px-4 py-2.5 text-sm text-white hover:bg-primarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-primaryprimary active:bg-primarysecondary disabled:cursor-not-allowed disabled:opacity-60 ${customStyling}`} name={name} form={form} type={type} disabled={disabled}>
      {text}
    </button>
  )
}
