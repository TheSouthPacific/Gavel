interface LabelProps {
  text: string;
  form?: string;
  htmlFor: string;
  customStyling?: string;
}

export function Label({ text, form = "", htmlFor, customStyling = "" } : LabelProps) {
  return (
    <label className={`text-sm block text-black placeholder:text-black ${customStyling}`} form={form} htmlFor={htmlFor}>
      {text}
    </label>
  )
}
