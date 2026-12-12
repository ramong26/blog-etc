interface SubTitleProps {
  text: string;
  id?: string;
}
export function SubTitle({ text, id }: SubTitleProps) {
  return (
    <h2 id={id ?? undefined} className="text-18 font-semibold text-ash">
      {text}
    </h2>
  );
}
