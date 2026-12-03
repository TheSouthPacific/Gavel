interface FooterProps {
  text: string;
}

export function Footer({ text }: FooterProps) {
  return (
    <footer className="border-t border-border-subtle p-4 text-center text-xs text-text-main">
      {text}
    </footer>
  );
}
