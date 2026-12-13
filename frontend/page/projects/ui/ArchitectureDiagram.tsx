interface DiagramGroup {
  label?: string;
  start?: string;
  paths: string[][];
}

interface ArchitectureDiagramProps {
  title: string;
  groups: DiagramGroup[];
}

const nodeStyle = 'grid min-h-[52px] flex-1 place-items-center rounded-[10px] border border-[#d0d7de] bg-paper px-3 py-2.5 text-center text-15 font-medium text-[#1f2328]';

function DiagramArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[18px] shrink-0 self-center text-[#9aa3ad]">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ArchitectureDiagram({ title, groups }: ArchitectureDiagramProps) {
  return (
    <figure className="overflow-hidden rounded-xl border border-[#d0d7de] bg-[#f6f8fa]">
      <figcaption className="flex min-h-10 items-center justify-between gap-3 border-b border-[#d0d7de] bg-paper px-4 py-2 text-15 font-semibold text-[#1f2328]">
        {title}
        <span aria-hidden="true" className="font-mono text-12 font-normal text-ash">diagram</span>
      </figcaption>
      <div className="grid gap-[18px] p-5">
        {groups.map(({ label, start, paths }) => (
          <div key={label ?? title} className="grid gap-2.5">
            {label && <p className="text-15 font-bold text-ash">{label}</p>}
            {start && <div className="grid gap-2.5 [&>svg]:mx-auto [&>svg]:rotate-90"><div className={nodeStyle}>{start}</div><DiagramArrow /></div>}
            {paths.map((steps) => (
              <ol key={steps[0]} className="flex flex-col gap-2 sm:flex-row">
                {steps.map((step, index) => (
                  <li key={step} className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row [&>svg]:rotate-90 sm:[&>svg]:rotate-0">
                    {index > 0 && <DiagramArrow />}
                    <div className={nodeStyle}>{step}</div>
                  </li>
                ))}
              </ol>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
