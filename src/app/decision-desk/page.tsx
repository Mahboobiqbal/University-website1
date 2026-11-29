import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, GraduationCap, Landmark } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { getAllPrograms } from "@/data/departments";
import { getProgramDetails } from "@/data/program-details";

export const metadata: Metadata = {
  title: "One-Screen Decision Desk | University of Swat",
  description:
    "Pick a program, see its eligibility and study snapshot instantly, then apply to the University of Swat.",
};

interface DecisionDeskProps {
  searchParams: Promise<{ level?: string; program?: string }>;
}

const LEVELS = ["Undergraduate", "MS/MPhil", "PhD"] as const;

export default async function DecisionDeskPage({ searchParams }: DecisionDeskProps) {
  const params = await searchParams;
  const requestedLevel = LEVELS.find((level) => level === params.level) ?? "Undergraduate";
  const programs = getAllPrograms().filter((program) => program.level === requestedLevel);
  const selected =
    programs.find((program) => program.slug === params.program) ?? programs[0];
  const details = selected ? getProgramDetails(selected) : undefined;

  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Admissions shortcut
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-charcoal md:text-5xl">
          One-Screen Decision Desk
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
          Pick a program. See eligibility, duration, credit hours and the official fee guidance on
          one screen — then apply without hunting through ten pages.
        </p>

        <form
          action="/decision-desk"
          method="get"
          className="mt-8 grid gap-4 rounded-lg border border-line bg-paper p-5 md:grid-cols-3"
        >
          <label className="text-sm font-medium text-charcoal">
            Study level
            <select
              name="level"
              defaultValue={requestedLevel}
              className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 font-normal outline-none focus:border-brand"
            >
              {LEVELS.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-charcoal">
            Program
            <select
              name="program"
              defaultValue={selected?.slug}
              className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 font-normal outline-none focus:border-brand"
            >
              {programs.map((program) => (
                <option key={program.slug} value={program.slug}>
                  {program.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="mt-auto rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            View Decision Summary
          </button>
        </form>

        {selected && details && (
          <>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              <article className="rounded-lg border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Selected program
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-charcoal">{selected.name}</h2>
                <p className="mt-2 text-sm text-ink-soft">{selected.departmentName}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green/5 px-3 py-1 text-xs font-medium text-green">
                    <Clock aria-hidden="true" size={13} /> {details.snapshot.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green/5 px-3 py-1 text-xs font-medium text-green">
                    <GraduationCap aria-hidden="true" size={13} /> {details.snapshot.creditHours}
                  </span>
                </div>
              </article>

              <article className="rounded-lg border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Eligibility snapshot
                </p>
                <p className="mt-3 leading-7 text-ink-soft">
                  {details.eligibility.academicRequirement}
                </p>
                <p className="mt-3 text-sm font-medium text-charcoal">
                  Minimum marks: {details.eligibility.minimumMarks}
                </p>
              </article>

              <article className="rounded-lg border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Fee &amp; campus
                </p>
                <p className="mt-3 flex items-center gap-2 leading-7 text-ink-soft">
                  <Landmark aria-hidden="true" size={17} className="shrink-0 text-brand" />
                  Official fee schedules are published by the Directorate of Admissions for each
                  intake. Verify the current challan before applying.
                </p>
                <p className="mt-3 text-sm text-ink-soft">
                  <strong className="font-semibold text-charcoal">Campus:</strong>{" "}
                  {details.snapshot.campus}
                </p>
              </article>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/apply?program=${selected.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              >
                Apply Now <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href={`/program/${selected.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-brand px-5 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand/5"
              >
                Full Program Details <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href="/admissions/guide/fee-undergraduate"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
              >
                Official Fee Guide <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link
                href="https://uswat.edu.pk/contact-list/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
              >
                Admissions Office: +92-946-920809 <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>

            <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
              <CheckCircle2 aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-green" />
              All figures and requirements shown here come from the University of Swat program
              records. Always confirm the current admission notice on uswat.edu.pk.
            </p>
          </>
        )}
      </section>
    </InnerPageLayout>
  );
}
