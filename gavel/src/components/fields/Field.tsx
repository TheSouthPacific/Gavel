interface FieldProps {
  placeholder: string;
  name: string;
  id: string;
  checked?: boolean;
  required?: boolean;
  disabled?: boolean;
  type: "text" | "integer" | "password"
  customStyling?: string;
}

export function Field({ placeholder, name, id, checked = false, required = false, disabled = false, type, customStyling = "" } : FieldProps) {
  return (
    <input className={`border text-sm rounded-xl block px-3 py-2.5 text-black placeholder:text-black ${customStyling}`} type={type} placeholder={placeholder} name={name} id={id} checked={checked} required={required} disabled={disabled}/>
  )
}
