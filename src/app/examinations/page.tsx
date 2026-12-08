import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  ScrollText,
} from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";

export const metadata: Metadata = {
  title: "Examinations | University of Swat",
  description:
    "Examination services at the University of Swat - schedules, results, transcripts, forms and Controller of Examinations contact.",
};

const services = [
  {
    title: "Controller of Examinations",
    text: "Examination conduct, scheduling, records and official transcripts.",
    href: "/administration/controller-of-examination",
    icon: GraduationCap,
  },
  {
    title: "Date sheets & schedules",
    text: "Semester and terminal examination schedules published by the university.",
    href: "/downloads",
    icon: CalendarDays,
  },
  {
    title: "Results & transcripts",
    text: "Result notifications, DMCs and transcript requests through official channels.",
    href: "/administration/controller-of-examination",
    icon: ScrollText,
  },
  {
    title: "Forms & downloads",
    text: "Examination forms, applications and related documents.",
    href: "/downloads",
    icon: FileText,
  },
];

const quickLinks = [
  { label: "Academic calendar", href: "/events" },
  { label: "Downloads", href: "/downloads" },
  { label: "Admissions", href: "/admissions" },
  { label: "Fee structure", href: "/fee-structure" },
  { label: "Student portal", href: "/login" },
  { label: "Contact university", href: "/contact" },
];

export default function ExaminationsPage() {
  return (
    <InnerPageLayout contentClassName="overflow-visible border-0 bg-transparent shadow-none sm:rounded-none">
      <section className="bg-[#17231d] text-white">
        <div className="site-container py-10 sm:py-12 lg:py-14">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            Student services
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Examinations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Official examination services, schedules, results and records for students of the
            University of Swat.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/administration/controller-of-examination"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-green transition-colors hover:bg-gold hover:text-charcoal"
            >
              Controller of Examinations
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/downloads"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Forms & downloads
            </Link>
          </div>
        </div>
      </section>

      <div className="site-container grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 lg:py-10">
        <div>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              Services
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-charcoal sm:text-2xl">
              Examination services
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              Use the official links below for schedules, results, records and examination-related
              documents.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {services.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-xl border border-line bg-white p-5 transition-all hover:border-brand/30 hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-soft/40 transition-colors group-hover:text-brand"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-charcoal transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-line bg-paper/50 p-5">
            <div className="flex items-start gap-3">
              <ClipboardList aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <h3 className="text-sm font-semibold text-charcoal">Before you visit</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  For the latest date sheets, result notifications and official instructions, rely on
                  announcements published by the University of Swat and the Controller of
                  Examinations. Bring the required documents when requesting transcripts or
                  corrections.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
              Quick links
            </p>
            <ul className="mt-3 space-y-0.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-2 rounded-md px-2 py-2 text-sm text-ink-soft transition-colors hover:bg-paper hover:text-brand"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 text-ink-soft/40 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
              Need help
            </p>
            <h3 className="mt-1.5 text-base font-semibold text-charcoal">Examination office</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Contact the university for examination-related queries and official guidance.
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <a href="tel:+92946920122" className="flex items-center gap-2.5 text-ink-soft hover:text-brand">
                <Phone aria-hidden="true" className="h-4 w-4 text-brand" />
                +92-946-920122
              </a>
              <a href="mailto:controller.exams@uswat.edu.pk" className="flex items-center gap-2.5 text-ink-soft hover:text-brand">
                <Mail aria-hidden="true" className="h-4 w-4 text-brand" />
                controller.exams@uswat.edu.pk
              </a>
            </div>
          </div>
        </aside>
      </div>
    </InnerPageLayout>
  );
}
