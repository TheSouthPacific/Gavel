import type { MouseEventHandler } from "react";

interface SecondaryButtonProps {
  text: string;
  name?: string;
  form?: string;
  type: "button" | "reset" | "submit";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  customStyling?: string;
}

export function SecondaryButton({ text, name = "", form = "", type, onClick, customStyling = "", disabled = false }: SecondaryButtonProps) {
  return (
    <button className={`box-border rounded-xl border border-transparent bg-secondaryprimary px-4 py-2.5 text-sm text-white hover:bg-secondarysecondary focus:outline-2 focus:outline-offset-2 focus:outline-secondaryprimary active:bg-secondarysecondary disabled:cursor-not-allowed disabled:opacity-60 ${customStyling}`} name={name} form={form} type={type} onClick={onClick} disabled={disabled}>
      {text}
    </button>
  )
}
