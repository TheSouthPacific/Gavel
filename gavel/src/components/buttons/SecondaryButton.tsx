interface SecondaryButtonProps {
  text: string;
}

export function SecondaryButton({ text } : SecondaryButtonProps){
  return (
    <button className="btn btn-primary mt-1.5 float-right bg-secondary rounded-xl box-border border border-transparent rounded-base text-sm px-4 py-2.5 text-white disabled:opacity-60">
      {text}
    </button>
  )
}
