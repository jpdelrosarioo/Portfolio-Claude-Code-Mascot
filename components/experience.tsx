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
          className="grid grid-cols-[2.75rem_1fr_auto] items-baseline gap-x-3 border-b border-g200 py-3 sm:grid-cols-[4rem_1fr_auto] sm:gap-x-4"
        >
          <span className="micro text-g500">{x.year}</span>
          <span className="text-[13px] font-medium sm:text-[14px]">{x.role}</span>
          <span className="text-right text-[12px] text-g500 sm:text-[13px]">{x.company}</span>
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
