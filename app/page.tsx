import { AiLogos } from "@/components/ai-logos";
import { OrganizationsList, Certifications, LearningBuilding } from "@/components/credentials";
import { EmailButton } from "@/components/email-button";
import { NameMascot } from "@/components/name-mascot";
import { BlogList } from "@/components/blog-list";
import { Experience, Stack } from "@/components/experience";
import { GithubGrid } from "@/components/github-grid";
import { Icon } from "@/components/icons";
import { LatestBuild } from "@/components/latest-build";
import { Portrait } from "@/components/portrait";
import { ProjectDeck } from "@/components/project-deck";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { portraitFocus, portraitFps, portraitFrames } from "@/lib/portrait-frames";
import { ctas, projects, site } from "@/data/site";

export default function Home() {
  const year = new Date().getFullYear();
  const githubHref = site.githubUser ? `https://github.com/${site.githubUser}` : "https://github.com/";

  return (
    <div className="mx-auto max-w-[44rem] px-4 pt-12 lg:max-w-[45rem] lg:px-6 lg:pt-24">
      {/* ───────── Hero ───────── */}
      <header id="top" className="relative isolate scroll-mt-14">
        <div className="grid grid-cols-[7.5rem_1fr] items-start gap-4 sm:grid-cols-[18rem_1fr] sm:gap-9">
          <Reveal className="w-[7.5rem] sm:mx-0 sm:w-full sm:max-w-[18rem]">
            <Portrait src={site.portrait || undefined} srcDark={site.portraitDark || undefined} frames={portraitFrames()} fps={portraitFps()} alt={`Portrait of ${site.name}`} style={site.portraitStyle} focus={portraitFocus()} />
          </Reveal>

          <div className="min-w-0">
            {/* relative z-30: the mascot's speech bubble opens over the intro text below */}
            <Reveal className="relative z-30">
              <NameMascot name={site.name} className="whitespace-nowrap font-pixel text-[clamp(1.05rem,4.5vw,1.95rem)] leading-none" />
            </Reveal>

            <Reveal as="p" className="mt-3 text-[13px] leading-[1.85] sm:mt-6 sm:text-[15px] sm:leading-[2.15]">
              {site.intro.map((seg, i) =>
                "chip" in seg ? (
                  <span
                    key={i}
                    className="mx-0.5 inline-flex items-center gap-1.5 rounded-full bg-g100 px-2.5 py-0.5 align-baseline text-[14px] font-medium leading-snug"
                  >
                    {seg.icon && <Icon name={seg.icon} />}
                    {seg.chip}
                  </span>
                ) : "logos" in seg ? (
                  <AiLogos key={i} logos={seg.logos} label={seg.label} />
                ) : "br" in seg ? (
                  <br key={i} />
                ) : (
                  <span key={i}>{seg.t}</span>
                ),
              )}
            </Reveal>
          </div>
        </div>

        <LatestBuild />
      </header>

      {/* ───────── Blog ───────── */}
      <Section id="blog" label="Blog" cta={{ label: "All posts", href: ctas.blog }}>
        <BlogList />
      </Section>

      {/* ───────── Projects ───────── */}
      <Section id="projects" label="Projects" cta={{ label: "All projects", href: ctas.projects }}>
        <ProjectDeck projects={projects} />
      </Section>

      {/* ───────── Experience (+ stack) ───────── */}
      <Section id="experience" label="Experience" cta={{ label: "Full history", href: ctas.experience }}>
        <Experience />
        <Stack />
      </Section>

      {/* ───────── Certifications ───────── */}
      <Section id="certifications" label="Certifications" cta={{ label: "All certifications", href: ctas.certifications }}>
        <Certifications />
      </Section>

      {/* ───────── Learning & Building ───────── */}
      <Section id="learning-building" label="Learning & Building">
        <LearningBuilding />
      </Section>

      {/* ───────── Organizations ───────── */}
      <Section id="organizations" label="Organizations" cta={{ label: "All organizations", href: ctas.organizations }}>
        <OrganizationsList />
      </Section>

      {/* ───────── GitHub ───────── */}
      <Section
        id="github"
        label="GitHub"
        cta={site.githubUser ? { label: `@${site.githubUser} ↗`, href: githubHref } : undefined}
      >
        <GithubGrid />
      </Section>

      {/* ───────── Contact ───────── */}
      <section id="contact" aria-labelledby="contact-title" className="mt-24 scroll-mt-14 lg:scroll-mt-10">
        <Reveal className="relative z-20 rounded-2xl border border-white/60 bg-linear-to-b from-white/80 to-g50/90 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.85)] dark:border-g200 dark:from-g50 dark:to-bg dark:shadow-card">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(rgb(var(--ink)/0.1)_1px,transparent_1px)] bg-[length:10px_10px]"
          />
          <div className="relative flex flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
            <div>
              <h2
                id="contact-title"
                className="font-mono text-[1.4rem] font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[1.7rem]"
              >
                Let&apos;s build something.
              </h2>
              <p className="mt-1.5 text-[13px] text-g500 sm:text-[14px]">
                Open for internships and collaborations.
              </p>
            </div>

            <EmailButton
              email={site.email}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink px-5 py-3 font-mono text-[12px] font-medium leading-none text-bg shadow-sm transition-opacity duration-200 hover:opacity-85"
            >
              {site.email}
            </EmailButton>
          </div>
        </Reveal>
      </section>

      {/* ───────── Footer ───────── */}
      <footer className="mt-24 flex items-center justify-between gap-4 border-t border-g200 pb-8 pt-6">
        <span className="micro text-g500">
          © {year} {site.name}
        </span>
        <a href="#top" className="micro text-g500 transition-colors duration-200 hover:text-ink max-lg:-my-3.5 max-lg:inline-block max-lg:py-3.5">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
