import type { ChangeEventHandler } from "react";

interface FieldProps {
  placeholder?: string;
  name: string;
  title?: string;
  id: string;
  value?: string | number;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  min?: string;
  max?: string;
  step?: string;
  checked?: boolean;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean
  type: "text" | "integer" | "date" | "datetime-local" | "password";
  customStyling?: string;
}

export function Field({ placeholder = "", name, title = "", id, onChange, checked, required = false, disabled = false, readOnly = false, type, customStyling = "", value, min = "", max = "", step = "" }: FieldProps) {
  const inputType = type === "integer" ? "number" : type;

  return (
    <input className={`block w-full min-w-0 rounded-xl border px-3 py-2.5 text-sm text-black placeholder:text-black disabled:cursor-not-allowed disabled:opacity-60 ${customStyling}`} type={inputType} placeholder={placeholder} name={name} title={title} id={id} onChange={onChange} value={value} min={min} max={max} step={step} checked={checked} required={required} disabled={disabled} readOnly={readOnly}/>
  )
}
