interface LabelProps {
  text: string;
  form?: string;
  title?: string;
  htmlFor: string;
  customStyling?: string;
}

export function Label({ text, form = "", title = "", htmlFor, customStyling = "" }: LabelProps) {
  return (
    <label className={`text-sm block text-black placeholder:text-black ${customStyling}`} form={form} title={title} htmlFor={htmlFor}>
      {text}
    </label>
  )
}
