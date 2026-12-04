import { experience, stack } from "@/data/site";
import { Reveal } from "./reveal";

/** Vertical dotted timeline for roles and education. */
export function Experience() {
  return (
    <ol className="relative space-y-7 pl-7">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-2 left-[7.5px] top-3 border-l border-dotted border-g300"
      />
      {experience.map((x, i) => (
        <Reveal as="li" key={`${x.year}-${x.role}-${i}`} className="relative">
          {x.current ? (
            <span
              aria-hidden
              className="absolute -left-7 top-[3px] grid size-4 place-items-center rounded-full bg-emerald-500/20"
            >
              <span className="absolute size-3 animate-ping rounded-full bg-emerald-500/50" />
              <span className="relative size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgb(16_185_129/0.7)]" />
            </span>
          ) : (
            <span
              aria-hidden
              className="absolute -left-[24px] top-[7px] size-2 rounded-full border-[1.5px] border-ink/75 bg-bg"
            />
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] leading-none tracking-[0.04em] text-g500">
              {x.year}
            </span>
            {x.current && (
              <span className="rounded-full bg-ink px-2 py-[3px] font-mono text-[9px] font-semibold uppercase leading-none tracking-[0.08em] text-bg">
                Now
              </span>
            )}
          </div>

          <p className="mt-1.5 text-[14px] font-semibold leading-snug text-ink sm:text-[15px]">
            {x.role}
            <span aria-hidden className="mx-1.5 font-normal text-g400">
              ·
            </span>
            {x.company}
          </p>

          {x.summary && (
            <p className="mt-0.5 text-[13px] leading-relaxed text-g500">{x.summary}</p>
          )}
        </Reveal>
      ))}
    </ol>
  );
}

/** Clean hairline-ruled technology stack table. */
export function Stack() {
  const groups = stack.filter((g) => g.items.length > 0);

  return (
    <div id="stack" className="mt-14 scroll-mt-14 lg:scroll-mt-10">
      <Reveal as="h3" className="mb-6 font-pixel text-[13px] font-medium leading-none text-g500">
        Stack
      </Reveal>
      <dl className="border-t border-g200">
        {groups.map((g) => (
          <Reveal
            as="div"
            key={g.group}
            className="grid grid-cols-1 gap-1 border-b border-g200 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-4"
          >
            <dt className="micro text-g500">{g.group}</dt>
            <dd className="flex flex-wrap items-baseline gap-y-0.5 font-mono text-[13px] leading-relaxed text-ink">
              {g.items.map((item, idx) => (
                <span key={item} className="inline-flex items-baseline">
                  <span>{item}</span>
                  {idx < g.items.length - 1 && (
                    <span aria-hidden className="mx-2 text-g400">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
