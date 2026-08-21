interface SubTitleProps {
  text: string;
  id?: string;
}
export function SubTitle({ text, id }: SubTitleProps) {
  return (
    <h2 id={id ?? undefined} className="text-subheading font-semibold text-ash">
      {text}
    </h2>
  );
}
