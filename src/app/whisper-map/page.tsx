import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, GraduationCap, Mail, MapPin, Search } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { CampusMapLoader } from "@/components/maps/campus-map-loader";

export const metadata: Metadata = {
  title: "Whisper Map — Campus Guide | University of Swat",
  description:
    "The questions every new student asks, answered — with a real interactive campus map of the University of Swat.",
};

const guides = [
  {
    category: "Admissions",
    question: "Where should I begin my application?",
    answer: "Review programs, eligibility and the admission roadmap before applying.",
    href: "/admissions",
    icon: GraduationCap,
  },
  {
    category: "Campus",
    question: "Which campus should I visit?",
    answer: "Explore the Main Campus and Women Campus, including locations and facilities.",
    href: "/campuses",
    icon: Building2,
  },
  {
    category: "Faculty",
    question: "Who leads or teaches in a department?",
    answer: "Find faculty profiles, academic titles and areas of expertise.",
    href: "/experts",
    icon: Search,
  },
  {
    category: "Examinations",
    question: "Where can I find examination services?",
    answer: "Navigate to date sheets, results, transcripts and controller information.",
    href: "/examinations",
    icon: Mail,
  },
  {
    category: "Programs",
    question: "Which program is right for me?",
    answer: "Search undergraduate, graduate and doctoral study pathways.",
    href: "/programs",
    icon: GraduationCap,
  },
  {
    category: "Visit",
    question: "How do I contact or visit the university?",
    answer: "Get campus directions, office details and University of Swat contact information.",
    href: "/contact",
    icon: MapPin,
  },
];

export default function UniversityGuideMapPage() {
  return (
    <InnerPageLayout>
      <section className="overflow-hidden rounded-lg bg-green px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
          First-year survival
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-5xl xl:text-6xl">
          Whisper Map of Campus Confusion
        </h1>
        <p className="mt-5 max-w-2xl leading-7 text-white/80">
          The quiet questions every new student asks — now paired with a real interactive campus
          map. Find a building on the map, then jump to the right page.
        </p>
        <Link
          href="/campus-map"
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-green"
        >
          Open Full Campus Map <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Find your way
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-charcoal md:text-4xl">
            Explore the campus
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Search for a department, office or facility, switch between map, satellite and live
            Google views, and click a label for details and directions.
          </p>
        </div>
        <CampusMapLoader />
      </section>

      <section className="bg-paper px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Quick directions
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-charcoal md:text-4xl">
            What are you looking for?
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Choose a topic below to open the relevant University of Swat page.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                key={guide.question}
                href={guide.href}
                className="group rounded-lg border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_14px_30px_rgba(35,54,35,.10)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-gray-300 transition-colors group-hover:text-brand" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  {guide.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-charcoal group-hover:text-brand">
                  {guide.question}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{guide.answer}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </InnerPageLayout>
  );
}
