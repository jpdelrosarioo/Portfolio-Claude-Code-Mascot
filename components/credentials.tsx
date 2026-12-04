import Image from "next/image";
import { Organizations, certifications, learningBuilding } from "@/data/site";
import { MobileCardDeck } from "./mobile-card-deck";
import { Reveal } from "./reveal";

function CertCard({ c }: { c: (typeof certifications)[number] }) {
  return (
    <div className="h-full rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg p-[5px] shadow-card transition-[translate,box-shadow] duration-[420ms] ease-expo hover:-translate-y-0.5 hover:shadow-card-hover">
      <a
        href={c.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid h-full justify-items-center gap-1 rounded-xl border border-g200 px-3 py-5 text-center"
      >
        {c.mark.startsWith("/") ? (
          // a path such as "/microsoft.svg" (a file in /public) shows that image
          <Image
            src={c.mark}
            alt=""
            width={80}
            height={80}
            unoptimized={c.mark.endsWith(".svg")} // Next doesn't resize SVGs; they scale on their own
            className="mb-2 size-10 rounded-lg border border-g200 bg-white object-contain p-1"
          />
        ) : (
          // anything else, like "A", is shown as a letter
          <span aria-hidden className="mb-2 grid size-10 place-items-center rounded-lg border border-g200 bg-bg font-pixel text-sm leading-none">
            {c.mark}
          </span>
        )}
        <span className="text-[13px] font-semibold leading-snug">{c.title}</span>
        <span className="micro text-g500">{c.issuer}</span>
        <span className="micro mt-2 inline-flex items-center gap-1.5 text-g400 transition-colors duration-200 group-hover:text-ink">
          <span aria-hidden>‹</span> Verify <span aria-hidden>›</span>
        </span>
      </a>
    </div>
  );
}

/** Three cards, each with an inset hairline frame and a logo slot. */
export function Certifications() {
  return (
    <>
      <Reveal>
        <MobileCardDeck
          label="Certifications"
          keys={certifications.map((c) => c.title)}
          labels={certifications.map((c) => c.title)}
        >
          {certifications.map((c) => (
            <CertCard key={c.title} c={c} />
          ))}
        </MobileCardDeck>
      </Reveal>

      <ul className="hidden gap-3 lg:grid lg:grid-cols-3">
        {certifications.map((c) => (
          <Reveal as="li" key={c.title}>
            <CertCard c={c} />
          </Reveal>
        ))}
      </ul>
    </>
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
