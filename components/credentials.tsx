import Image from "next/image";
import { Organizations, certifications, learningBuilding } from "@/data/site";
import { Reveal } from "./reveal";

function CertCard({ c }: { c: (typeof certifications)[number] }) {
  return (
    <a
      href={c.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/60 bg-linear-to-b from-white/75 to-g50/90 px-4 py-3.5 shadow-[0_6px_18px_-10px_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.8)] transition-[transform,box-shadow,border-color] duration-300 ease-expo hover:-translate-y-0.5 hover:shadow-card-hover dark:border-g200 dark:from-g50 dark:to-bg dark:shadow-card sm:px-5 sm:py-4"
    >
      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
        {c.mark.startsWith("/") ? (
          <Image
            src={c.mark}
            alt=""
            width={64}
            height={64}
            unoptimized={c.mark.endsWith(".svg")}
            className="size-7 shrink-0 object-contain sm:size-8"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-lg border border-g200 bg-bg font-pixel text-xs leading-none sm:size-8"
          >
            {c.mark}
          </span>
        )}

        <div className="min-w-0">
          <span className="block truncate text-[14px] font-semibold leading-snug text-ink">
            {c.title}
          </span>
          <span className="micro mt-0.5 block text-g500">
            {c.year ? `${c.issuer} · ${c.year}` : c.issuer}
          </span>
        </div>
      </div>

      <span className="micro shrink-0 inline-flex items-center gap-1 text-g500 underline decoration-g300 underline-offset-4 transition-colors duration-200 group-hover:text-ink group-hover:decoration-ink">
        Verify <span aria-hidden>↗</span>
      </span>
    </a>
  );
}

/** Stacked horizontal certification cards with issuer mark and verify link. */
export function Certifications() {
  return (
    <ul className="flex flex-col gap-3">
      {certifications.map((c) => (
        <Reveal as="li" key={c.title}>
          <CertCard c={c} />
        </Reveal>
      ))}
    </ul>
  );
}

/** Quote cards: serif text, hairline, then who said it. */
/** Single wide status/bento card for what I'm currently learning & building. */
export function LearningBuilding() {
  return (
    <Reveal className="rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg p-[5px] shadow-card">
      <div className="rounded-xl border border-g200 p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
          <span className="micro text-g500">Active Focus</span>
        </div>

        {learningBuilding.length === 0 ? (
          <p className="text-[13px] leading-[1.6] text-g500">Nothing listed yet.</p>
        ) : (
          <ul className="divide-y divide-g200">
            {learningBuilding.map((item) => (
              <li
                key={item.title}
                className="flex flex-row items-start gap-3.5 py-4 first:pt-0 last:pb-0 sm:gap-4"
              >
                {item.image && (
                  <div className="relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border border-g200 bg-bg sm:w-44">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 640px) 176px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <span className="micro block text-g500">{item.category}</span>
                  <h3 className="mt-1.5 text-[15px] font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-g500">{item.description}</p>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="micro mt-2.5 inline-flex items-center gap-1 text-g400 transition-colors duration-200 hover:text-ink"
                    >
                      View course <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

/** A simple row of logo-slot + name + role. */
export function OrganizationsList() {
  return (
    <Reveal as="ul" className="flex flex-wrap gap-x-8 gap-y-5">
      {Organizations.map((a) => (
        <li key={a.name} className="flex items-center gap-3">
          {a.mark.startsWith("/") ? (
            // a path such as "/projects/JPSSITE.jpg" (a file in /public) shows that image
            <Image
              src={a.mark}
              alt=""
              width={72}
              height={72}
              unoptimized={a.mark.endsWith(".svg")} // Next doesn't resize SVGs; they scale on their own
              className="size-9 shrink-0 rounded-lg border border-g200 bg-white object-contain p-0.5"
            />
          ) : (
            // anything else, like "S", is shown as a letter
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg border border-g200 bg-g50 font-pixel text-sm leading-none">
              {a.mark}
            </span>
          )}
          <span>
            <span className="block text-[13px] font-semibold leading-tight">{a.name}</span>
            <span className="micro mt-0.5 block text-g500">{a.role}</span>
          </span>
        </li>
      ))}
    </Reveal>
  );
}
