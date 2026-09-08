interface TitleProps {
  text: string;
  id?: string;
}
export function Title({ text, id }: TitleProps) {
  return (
    <h2
      id={id ?? undefined}
      className="text-heading-sm font-semibold text-ink-black"
    >
      {text}
    </h2>
  );
}
