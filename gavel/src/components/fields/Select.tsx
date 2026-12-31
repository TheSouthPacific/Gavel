import type { ChangeEventHandler } from 'react';

interface SelectProps {
  name: string;
  id: string;
  title?: string;
  options: SelectOptionProps[];
  multiple?: boolean;
  required?: boolean;
  disabled?: boolean;
  customStyling?: string;
  value?: string | string[];
  onChange?: ChangeEventHandler<HTMLSelectElement>;
}

export interface SelectOptionProps {
  label: string;
  value: string;
  disabled?: boolean;
}

export function Select({ name, id, title = "", options, multiple = false, required = false, disabled = false, customStyling = "", value, onChange }: SelectProps) {
  const defaultValue = value === undefined ? (multiple ? [] : "") : undefined;
  return (
    <select className={`block w-full min-w-0 rounded-xl border bg-white px-3 py-2.5 text-sm text-black disabled:cursor-not-allowed disabled:opacity-60 ${customStyling}`} name={name} id={id} title={title} value={value} defaultValue={defaultValue} multiple={multiple} required={required} disabled={disabled} onChange={onChange}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}