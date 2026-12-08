interface PrimaryButtonProps {
  text: string;
}

export function PrimaryButton({ text } : PrimaryButtonProps){
  return (
    <button className="btn btn-primary mt-1.5 float-right bg-primary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60">
      {text}
    </button>
  )
}
