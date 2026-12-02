import Link from "next/link";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import {
  AFFILIATION_STATS,
  PRIVATE_COLLEGES,
  PUBLIC_COLLEGES,
  type AffiliatedCollege,
} from "@/data/affiliated-colleges";

export const metadata = {
  title: "Affiliated Colleges | University of Swat",
  description:
    "Public and private sector colleges affiliated with the University of Swat for undergraduate degree programmes across Swat, Shangla and Buner.",
};

const OFFICIAL_PUBLIC_LIST =
  "https://uswat.edu.pk/public-sector-affiliated-colleges/";
const OFFICIAL_PRIVATE_LIST =
  "https://uswat.edu.pk/private-sector-affiliated-colleges/";

const stats = [
  { label: "Public sector colleges", value: AFFILIATION_STATS.publicColleges },
  { label: "Private sector colleges", value: AFFILIATION_STATS.privateColleges },
  { label: "Districts covered", value: AFFILIATION_STATS.districts },
  { label: "Affiliated programmes", value: AFFILIATION_STATS.programmes },
];

function CollegeCard({ college }: { college: AffiliatedCollege }) {
  const visibleProgrammes = college.programmes.slice(0, 6);
  const remaining = college.programmes.length - visibleProgrammes.length;

  return (
    <article className="flex h-full flex-col border border-gray-200 bg-white transition-colors duration-300 hover:border-brand">
      <div className="flex-1 p-5">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-green-2">
          <MapPin aria-hidden="true" size={13} />
          {college.location ?? `${college.district} district`}
        </p>
        <h3 className="mt-3 text-lg font-medium leading-snug text-charcoal">{college.name}</h3>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {visibleProgrammes.map((programme) => (
            <li
              key={programme}
              className="border border-gray-200 bg-[#f7f8f6] px-2.5 py-1 text-xs font-medium text-gray-700"
            >
              {programme}
            </li>
          ))}
          {remaining > 0 && (
            <li className="border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-500">
              +{remaining} more
            </li>
          )}
        </ul>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
        <span>Affiliated since {college.since}</span>
        <span className="font-semibold uppercase tracking-[0.12em] text-gray-400">
          {college.sector === "public" ? "Public" : "Private"}
        </span>
      </div>
    </article>
  );
}

function CollegeSection({
  id,
  eyebrow,
  title,
  description,
  colleges,
  officialList,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  colleges: AffiliatedCollege[];
  officialList: string;
}) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-green-2">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-light text-charcoal sm:text-3xl">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
        </div>
        <a
          href={officialList}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
        >
          Official affiliation list
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {colleges.map((college) => (
          <CollegeCard key={college.id} college={college} />
        ))}
      </div>
    </section>
  );
}

export default function AffiliatedCollegesPage() {
  return (
    <InnerPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Affiliated Colleges" },
      ]}
    >
      <article className="bg-white">
        <header className="bg-[#17231d] px-5 py-10 text-white sm:px-8 lg:px-12 lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b9d2bd]">
            Affiliations
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-light text-balance md:text-5xl">
            Affiliated Colleges
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/80">
            Colleges across Swat, Shangla and Buner teach University of Swat degree programmes
            under affiliation. Each entry below lists the programmes a college is affiliated for
            and the year its affiliation was recorded.
          </p>

          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.13em] text-white/65">
                  {stat.label}
                </dt>
                <dd className="font-heading text-4xl font-semibold leading-none tracking-[-0.03em] text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <nav aria-label="College sectors" className="mb-10 flex flex-wrap gap-3">
            <a
              href="#public"
              className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
            >
              <GraduationCap aria-hidden="true" size={16} className="text-brand" />
              Public sector ({AFFILIATION_STATS.publicColleges})
            </a>
            <a
              href="#private"
              className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
            >
              <GraduationCap aria-hidden="true" size={16} className="text-brand" />
              Private sector ({AFFILIATION_STATS.privateColleges})
            </a>
          </nav>

          <div className="space-y-14">
            <CollegeSection
              id="public"
              eyebrow="Government colleges"
              title="Public Sector Affiliated Colleges"
              description="Government degree colleges in Swat, Shangla and Buner affiliated for undergraduate programmes, from the 2012 record at Jahanzeb College to the 2024 affiliations."
              colleges={PUBLIC_COLLEGES}
              officialList={OFFICIAL_PUBLIC_LIST}
            />

            <CollegeSection
              id="private"
              eyebrow="Private colleges"
              title="Private Sector Affiliated Colleges"
              description="Private colleges granted affiliation for degree programmes in Swat and Shangla, including BS, B.Ed. and BBA pathways."
              colleges={PRIVATE_COLLEGES}
              officialList={OFFICIAL_PRIVATE_LIST}
            />
          </div>

          <aside className="mt-14 border border-gray-200 bg-[#f7f8f6] p-6 sm:p-8">
            <h2 className="text-xl font-medium text-charcoal">Applying for affiliation</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
              A college seeking affiliation submits an application with its programme details to
              the university. The relevant academic bodies review the request before the
              affiliation record is issued and published in the lists above.
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-2 border border-green-2 px-5 py-2.5 text-sm font-medium text-green-2 transition-colors hover:bg-[#233623] hover:text-white"
              >
                Forms &amp; downloads
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
              >
                Contact the university
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </InnerPageLayout>
  );
}
