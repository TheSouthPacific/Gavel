interface TextFieldProps {
  placeholder: string;
  name: string;
  required: boolean;
  disabled: boolean;
  type: "text" | "integer" | "password"
  customStyling: string;
}

export function TextField({ placeholder, name, required, disabled, type, customStyling } : TextFieldProps){
  return (
    <input className={`border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black ${customStyling}`} type={type} placeholder={placeholder} name={name} required={required} disabled={disabled}/>
  )
}
