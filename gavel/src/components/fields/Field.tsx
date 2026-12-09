interface FieldProps {
  placeholder?: string;
  name: string;
  id: string;
  value?: string;
  min?: string;
  max?: string;
  checked?: boolean;
  required?: boolean;
  disabled?: boolean;
  type: "text" | "integer" | "date" | "password"
  customStyling?: string;
}

export function Field({ placeholder = "", name, id, checked = false, required = false, disabled = false, type, customStyling = "", value = "", min = "", max = "" } : FieldProps) {
  return (
    <input className={`border text-sm rounded-xl block px-3 py-2.5 text-black placeholder:text-black ${customStyling}`} type={type} placeholder={placeholder} name={name} id={id} value={value} min={min} max={max} checked={checked} required={required} disabled={disabled}/>
  )
}
