interface TextFieldProps {
  placeholder: string;
  name: string;
  required: boolean;
  type: "text" | "integer"
}

export function TextField({ placeholder, name, required, type } : TextFieldProps){
  return (
    <input className="border text-sm rounded-xl block w-full px-3 py-2.5 text-black placeholder:text-black" type={type} placeholder={placeholder} name={name} required={required}/>
  )
}
