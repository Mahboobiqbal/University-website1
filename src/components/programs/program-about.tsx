"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  Landmark,
  Layers,
  Lightbulb,
  MapPin,
  MoveRight,
  School,
  Sparkles,
  Users,
} from "lucide-react";
import { type ProgramItem } from "@/data/departments";
import { getProgramDetails, type ProgramDetailRecord } from "@/data/program-details";

interface ProgramAboutProps {
  program: ProgramItem;
}

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Enrollment", href: "#enrollment" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Learning Outcomes", href: "#outcomes" },
  { label: "Scheme of Study", href: "#scheme-of-study" },
  { label: "Careers", href: "#careers" },
];

const COURSE_TYPE_STYLES: Record<string, string> = {
  Core: "bg-brand/10 text-brand",
  Lab: "bg-green/10 text-green",
  Thesis: "bg-gold/20 text-[#7a5c12]",
  Elective: "bg-paper text-ink-soft",
};

function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
          {title}
        </h2>
        {lead ? <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function ProgramAbout({ program }: ProgramAboutProps) {
  const details: ProgramDetailRecord = React.useMemo(
    () => getProgramDetails(program),
    [program]
  );

  const [activeSemester, setActiveSemester] = React.useState<number>(1);

  const currentSemesterData = React.useMemo(() => {
    return (
      details.schemeOfStudies.find((s) => s.semesterNumber === activeSemester) ??
      details.schemeOfStudies[0]
    );
  }, [details.schemeOfStudies, activeSemester]);

  const totalDegreeCredits = React.useMemo(() => {
    return details.schemeOfStudies.reduce((acc, sem) => acc + sem.totalCredits, 0);
  }, [details.schemeOfStudies]);

  const heroFacts = [
    { label: "Duration", value: details.snapshot.duration },
    { label: "Credit hours", value: `${details.snapshot.creditHours}` },
    { label: "Campus", value: details.snapshot.campus },
    { label: "Degree level", value: details.snapshot.degreeLevel },
  ];

  const pillars = [
    {
      icon: Layers,
      title: "Curriculum integrity",
      text: "A comprehensive blend of foundation theory, practical laboratory work and applied electives.",
    },
    {
      icon: School,
      title: "Qualified faculty",
      text: "Mentorship by experienced professors, researchers and HEC-approved supervisors.",
    },
    {
      icon: Sparkles,
      title: "Research ecosystem",
      text: "Access to departmental computing labs, specialised scientific equipment and digital libraries.",
    },
    {
      icon: Award,
      title: "Recognised credential",
      text: "An accredited degree recognised across Pakistan and accepted worldwide for higher studies.",
    },
  ];

  return (
    <article className="min-h-full bg-white text-charcoal">
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-[#17231d] text-white">
        <Image
          src={program.departmentImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#17231d]/85" />

        <div className="page-header-space relative mx-auto max-w-[var(--site-max)] px-5 pb-10 pt-6 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60 sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/academics" className="transition-colors hover:text-white">
                  Academics
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/programs" className="transition-colors hover:text-white">
                  Programs
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/90">
                {program.name}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-end">
            <div>
              <h1 className="max-w-[24ch] font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {program.name}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Offered by{" "}
                <Link
                  href={program.departmentHref}
                  className="font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  {program.departmentName}
                </Link>{" "}
                within the {program.faculty} at the University of Swat.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-green transition-colors hover:bg-gold hover:text-charcoal"
                >
                  Apply for admissions
                  <MoveRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href="#scheme-of-study"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  <BookOpen aria-hidden="true" className="h-4 w-4" />
                  Scheme of study
                </a>
              </div>
            </div>

            <div className="lg:justify-self-end lg:w-full lg:max-w-[400px]">
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90">
                  <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
                  {details.snapshot.degreeLevel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-200">
                  <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                  {details.enrollment.admissionStatus}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15">
                {heroFacts.map((fact) => (
                  <div key={fact.label} className="bg-[#17231d]/70 px-4 py-3">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-snug text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* Section navigation */}
      <nav
        aria-label="Program sections"
        className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur-md sm:top-[80px] lg:top-[128px]"
      >
        <div className="mx-auto max-w-[var(--site-max)] px-4 sm:px-6 lg:px-12">
          <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto py-2.5 text-xs font-medium text-ink-soft sm:gap-1.5 sm:text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-block rounded-full px-3 py-1.5 transition-colors hover:bg-paper hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="mx-auto max-w-[var(--site-max)] px-5 sm:px-8 lg:px-12">
        {/* 1. Overview */}
        <section id="overview" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
            <div>
              <SectionHeading eyebrow="Degree overview" title="About the program" />
              <div className="mt-5 space-y-4 text-sm leading-6 text-ink-soft sm:text-[15px] sm:leading-7">
                <p>{details.overview}</p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="rounded-xl border border-line p-5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <h3 className="text-sm font-semibold text-charcoal">{pillar.title}</h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{pillar.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="rounded-xl border border-line bg-paper/50 p-5 lg:sticky lg:top-44">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-mist">
                <Image
                  src={program.departmentImage}
                  alt={program.departmentName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-charcoal">Offered by</h3>
              <p className="mt-1 text-sm text-ink-soft">{program.departmentName}</p>

              <ul className="mt-4 space-y-2.5 border-t border-line pt-4 text-xs text-ink-soft">
                <li className="flex items-start gap-2">
                  <Landmark aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{program.faculty}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{details.snapshot.campus}</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href={program.departmentHref}
                  className="inline-flex items-center justify-between rounded-lg border border-brand/30 px-4 py-2.5 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  Visit department page
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-between rounded-lg bg-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  Check admissions
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Enrollment */}
        <section id="enrollment" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <SectionHeading
            eyebrow="Intake & capacity"
            title="Enrollment overview"
            lead="Annual admission allocations, seat quotas and application pathways."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="overflow-hidden rounded-xl border border-line">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/50 px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Seat allocation & quota breakdown</h3>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    Approved by the Academic Council for {details.enrollment.sessionLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-green/20 bg-green/10 px-3 py-1 text-xs font-medium text-green">
                  <Users aria-hidden="true" className="h-3.5 w-3.5" />
                  {details.enrollment.annualSeats} seats
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-paper text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">Quota category</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Description</th>
                      <th scope="col" className="px-5 py-3 text-right font-semibold">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {details.enrollment.quotas.map((quota) => (
                      <tr key={quota.category} className="transition-colors hover:bg-paper/60">
                        <td className="px-5 py-3 font-medium text-charcoal">{quota.category}</td>
                        <td className="px-5 py-3 text-xs leading-relaxed text-ink-soft sm:text-sm">
                          {quota.description}
                        </td>
                        <td className="px-5 py-3 text-right font-semibold text-brand">
                          {quota.percentage ?? "As per rule"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-line p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <FileCheck2 aria-hidden="true" className="h-4 w-4 text-brand" />
                  Application procedure
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                  {details.enrollment.applicationMode}
                </p>
                <Link
                  href="/admissions"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  Admissions portal instructions
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-line p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <Building2 aria-hidden="true" className="h-4 w-4 text-brand" />
                  Hostel & transport
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                  {details.enrollment.hostelTransport}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Eligibility */}
        <section id="eligibility" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <SectionHeading
            eyebrow="Requirements"
            title="Eligibility & admission criteria"
            lead="Academic prerequisites, minimum qualifying marks and submission documents."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-line p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                <Award aria-hidden="true" className="h-4 w-4" />
                Required academic credentials
              </div>

              <div className="mt-4 rounded-lg border border-brand/15 bg-brand/[0.05] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand/80">
                  Minimum benchmark
                </p>
                <p className="mt-1 text-xl font-bold text-charcoal">
                  {details.eligibility.minimumMarks}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-charcoal">Prerequisite qualification</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {details.eligibility.academicRequirement}
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Evaluation & merit formulation
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-soft">
                  {details.eligibility.criteriaDetails.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-line p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                <FileText aria-hidden="true" className="h-4 w-4" />
                Documentation & guidelines
              </div>

              <div className="mt-4 rounded-lg border border-gold/30 bg-gold/10 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7a5c12]">
                  Age limit regulation
                </p>
                <p className="mt-1 text-sm font-medium text-charcoal">{details.eligibility.ageLimit}</p>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-charcoal">Required admission documents</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-soft">
                  {details.eligibility.entryRequirements.map((requirement, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper text-[10px] font-semibold text-charcoal">
                        {index + 1}
                      </span>
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-line pt-4 text-xs italic leading-relaxed text-ink-soft">
                Candidates with foreign credentials (O/A-Levels, High School Diploma) must provide
                an IBCC / HEC equivalence certificate before final merit list confirmation.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Learning outcomes */}
        <section id="outcomes" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <SectionHeading
            eyebrow="Educational goals"
            title="Curriculum objectives & learning outcomes"
            lead="Core competencies, technical abilities and scholarly attributes graduates demonstrate on completion."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {details.learningOutcomes.map((outcome, index) => (
              <div
                key={outcome.title}
                className="rounded-xl border border-line p-5 transition-colors hover:border-brand/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-[11px] font-bold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-medium text-ink-soft">
                    {outcome.category}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-charcoal">{outcome.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{outcome.description}</p>
              </div>
            ))}

            <div className="rounded-xl bg-green p-5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-gold">
                <Lightbulb aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-white">Innovation & research culture</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Students engage in applied laboratory investigations, seminar discourse and
                interdisciplinary capstone work aligned with regional and national development.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Scheme of study */}
        <section id="scheme-of-study" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <SectionHeading
            eyebrow="Course breakdown"
            title="Semester-by-semester scheme of study"
            lead="Academic progression across semesters as approved by the Board of Studies."
            action={
              details.curriculum.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {details.curriculum.map((curriculum, index) => (
                    <a
                      key={index}
                      href={curriculum.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
                    >
                      <Download aria-hidden="true" className="h-3.5 w-3.5" />
                      {curriculum.title.length > 30
                        ? `${curriculum.title.slice(0, 30)}…`
                        : curriculum.title}
                    </a>
                  ))}
                </div>
              ) : undefined
            }
          />

          <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line text-sm sm:grid-cols-3">
            <div className="bg-paper/60 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Total credit hours
              </p>
              <p className="mt-1 text-lg font-semibold text-charcoal">
                {totalDegreeCredits > 0 ? totalDegreeCredits : details.snapshot.creditHours}
              </p>
            </div>
            <div className="bg-paper/60 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Total semesters
              </p>
              <p className="mt-1 text-lg font-semibold text-charcoal">
                {details.schemeOfStudies.length}
              </p>
            </div>
            <div className="bg-paper/60 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Delivery format
              </p>
              <p className="mt-1 text-sm font-medium leading-snug text-charcoal">
                Theory lectures & practical laboratory sessions
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
              {details.schemeOfStudies.map((semester) => {
                const isCurrent = semester.semesterNumber === activeSemester;
                return (
                  <button
                    key={semester.semesterNumber}
                    type="button"
                    onClick={() => setActiveSemester(semester.semesterNumber)}
                    aria-pressed={isCurrent}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isCurrent
                        ? "bg-brand text-white"
                        : "border border-line bg-white text-ink-soft hover:border-brand/40 hover:text-brand"
                    }`}
                  >
                    {semester.semesterName}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-line">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/50 px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">
                    {currentSemesterData.semesterName} courses
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    Standard course allocation approved by the Board of Studies
                  </p>
                </div>
                <span className="rounded-full border border-green/20 bg-green/10 px-3 py-1 text-xs font-semibold text-green">
                  {currentSemesterData.totalCredits} credit hours
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-paper text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">Code</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Course title</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Type</th>
                      <th scope="col" className="px-5 py-3 text-right font-semibold">Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {currentSemesterData.courses.map((course) => (
                      <tr key={course.code} className="transition-colors hover:bg-paper/60">
                        <td className="px-5 py-3">
                          <span className="inline-block rounded-md bg-paper px-2 py-0.5 font-mono text-xs font-medium text-charcoal">
                            {course.code}
                          </span>
                        </td>
                        <td className="px-5 py-3 font-medium text-charcoal">{course.title}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              COURSE_TYPE_STYLES[course.type] ?? "bg-paper text-ink-soft"
                            }`}
                          >
                            {course.type}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right font-semibold text-charcoal">
                          {course.credits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3 text-xs text-ink-soft">
                <span>Courses marked “Lab” include dedicated weekly experimental hours.</span>
                <span className="font-semibold text-charcoal">
                  Semester total: {currentSemesterData.totalCredits} credit hours
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Careers */}
        <section id="careers" className="scroll-mt-36 border-b border-line py-10 lg:py-12">
          <SectionHeading
            eyebrow="Future opportunities"
            title="Professional pathways & career prospects"
            lead="Employment domains, industry roles and higher academic progression for graduates."
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-line p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                <Building2 aria-hidden="true" className="h-4 w-4" />
                Key industry sectors
              </div>
              <ul className="mt-4 space-y-3">
                {details.careerProspects.sectors.map((sector) => (
                  <li key={sector} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                <Briefcase aria-hidden="true" className="h-4 w-4" />
                Typical roles
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {details.careerProspects.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full bg-brand/[0.07] px-3 py-1.5 text-xs font-medium text-brand ring-1 ring-brand/10"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-line p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                <GraduationCap aria-hidden="true" className="h-4 w-4" />
                Higher studies & research
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {details.careerProspects.higherStudies}
              </p>
              <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
                Graduates are prepared for competitive national examinations (CSS, PMS) and
                international scholarship evaluations.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-16">
          <div className="rounded-2xl bg-green p-6 text-white sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                Start your academic journey
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                Ready to apply for {program.name}?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                The University of Swat welcomes ambitious students. Check the current admission
                notice for eligibility, test requirements and deadlines before applying.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-green transition-colors hover:bg-gold hover:text-charcoal"
                >
                  Apply online now
                  <MoveRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href={program.departmentHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  About {program.departmentName}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
