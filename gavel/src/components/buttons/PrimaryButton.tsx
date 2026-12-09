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
    <button className={`btn btn-primary bg-primaryprimary hover:bg-primarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-primaryprimary active:bg-primarysecondary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60 ${customStyling}`} name={name} form={form} type={type} disabled={disabled}>
      {text}
    </button>
  )
}
