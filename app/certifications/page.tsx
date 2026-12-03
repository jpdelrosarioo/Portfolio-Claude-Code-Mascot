import type { Metadata } from "next";
import Link from "next/link";
import { Certifications } from "@/components/credentials";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Certifications · ${site.name}`,
  description: "All certifications and credentials.",
};

export default function CertificationsPage() {
  return (
    <div className="mx-auto max-w-[44rem] px-4 pb-20 pt-12 lg:max-w-[45rem] lg:px-6 lg:pt-24">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-pixel text-[13px] leading-none text-g500">04 — certifications</p>
          <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
            All certifications
          </h1>
          <p className="mt-1 text-[13px] text-g500">
            Credentials and verified courses.
          </p>
        </div>

        <Link
          href="/"
          className="micro shrink-0 text-g500 transition-colors duration-200 hover:text-ink"
        >
          ← Back
        </Link>
      </div>

      <Certifications />
    </div>
  );
}
