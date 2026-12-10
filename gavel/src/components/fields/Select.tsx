interface SelectProps {
  name: string;
  id: string;
  options: SelectOptionProps[];
  multiple?: boolean;
  required?: boolean;
  disabled?: boolean;
  customStyling?: string;
}

interface SelectOptionProps {
  label: string;
  value: string;
  disabled?: boolean;
}

export function Select({ name, id, options, multiple = false, required = false, disabled = false, customStyling = "" }: SelectProps) {
  return (
    <select className={`block w-full min-w-0 rounded-xl border bg-white px-3 py-2.5 text-sm text-black disabled:cursor-not-allowed disabled:opacity-60 ${customStyling}`} name={name} id={id} defaultValue="" multiple={multiple} required={required} disabled={disabled}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}