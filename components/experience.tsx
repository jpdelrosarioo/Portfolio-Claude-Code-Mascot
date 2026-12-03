import { experience, stack } from "@/data/site";
import { Reveal } from "./reveal";
import { StackCard } from "./stack-card";

/** Hairline-ruled career rows. */
export function Experience() {
  return (
    <ol className="border-t border-g200">
      {experience.map((x, i) => (
        <Reveal
          as="li"
          key={`${x.year}-${i}`}
          className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-0.5 border-b border-g200 py-3 sm:grid-cols-[4rem_1fr_auto]"
        >
          <span className="micro text-g500">{x.year}</span>
          <span className="text-[14px] font-medium">{x.role}</span>
          <span className="col-start-2 text-[13px] text-g500 sm:col-start-auto sm:text-right">{x.company}</span>
        </Reveal>
      ))}
    </ol>
  );
}

/** Technology stack grouped into a single rounded container. */
export function Stack() {
  return (
    <div id="stack" className="mt-12 scroll-mt-14 lg:scroll-mt-10">
      <Reveal as="h3" className="micro mb-4 text-g500">
        Stack
      </Reveal>
      {/* One rounded container; each category is a row inside it, and every technology has its logo. */}
      <Reveal>
        <StackCard groups={stack.filter((g) => g.items.length > 0)} />
      </Reveal>
    </div>
  );
}
