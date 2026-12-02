import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  Download,
  ExternalLink,
  Mail,
  Microscope,
} from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import {
  DEPARTMENTS,
  getFacultyMember,
  slugifyFacultyName,
} from "@/data/departments";

interface Props {
  params: Promise<{ department: string; member: string }>;
}

export function generateStaticParams() {
  return DEPARTMENTS.flatMap((department) =>
    department.facultyMembers.map((member) => ({
      department: department.id,
      member: slugifyFacultyName(member.name),
    }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { department, member } = await params;
  const profile = getFacultyMember(department, member);
  return {
    title: profile
      ? `${profile.member.name} | University of Swat`
      : "Faculty Profile | University of Swat",
    description: profile
      ? `${profile.member.name}, ${profile.member.title} in ${profile.department.name}.`
      : "University of Swat faculty profile.",
  };
}

export default async function FacultyProfilePage({ params }: Props) {
  const { department, member } = await params;
  const profile = getFacultyMember(department, member);
  if (!profile) notFound();

  const { department: dept, member: faculty } = profile;
  const initial = faculty.name.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s*/i, "").charAt(0);

  return (
    <InnerPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Faculty", href: "/faculties" },
        { label: faculty.name },
      ]}
    >
      <article className="overflow-hidden bg-white">
        <div className="px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
            <aside>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden bg-[#233623] shadow-[0_10px_30px_rgba(27,35,27,0.12)]">
                {faculty.image ? (
                <Image
                  src={faculty.image}
                  alt={faculty.name}
                  fill
                  priority
                  unoptimized={Boolean(faculty.image?.includes("uswat.edu.pk"))}
                  referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 280px, 340px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="relative flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#2b4430] via-[#20331f] to-[#17231d] px-6 text-center">
                    <span className="flex h-24 w-24 items-center justify-center rounded-full border border-white/25 font-heading text-4xl font-light text-white/85">
                      {initial}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                      Portrait not published
                    </span>
                    <span className="absolute inset-x-6 bottom-5 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/60">
                      {dept.name.replace(/^Department of\s+/i, "")}
                    </span>
                  </div>
                )}
              </div>

              <div className="mx-auto mt-6 max-w-[340px] divide-y divide-gray-200 border-y border-gray-200">
                {faculty.email && (
                  <a
                    href={`mailto:${faculty.email}`}
                    className="group flex gap-3 py-4 text-sm text-gray-700"
                  >
                    <Mail aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">Email</span>
                      <span className="break-all group-hover:text-brand group-hover:underline">{faculty.email}</span>
                    </span>
                  </a>
                )}
                <div className="flex gap-3 py-4 text-sm text-gray-700">
                  <Building2 aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">Office location</span>
                    {faculty.officeLocation || dept.contact.office || "University of Swat"}
                  </span>
                </div>
                {faculty.cvUrl && (
                  <Link
                    href={`/faculty/${dept.id}/${slugifyFacultyName(faculty.name)}/cv`}
                    className="flex items-center gap-3 py-4 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    <Download aria-hidden="true" size={17} /> Download CV (PDF)
                  </Link>
                )}
              </div>
            </aside>

            <div className="min-w-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand">Faculty profile</p>
              <h1 className="text-3xl font-light leading-tight text-charcoal sm:text-4xl xl:text-5xl">
                {faculty.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-brand sm:text-xl">{faculty.title}</p>

              <div className="mt-8 grid border-y border-gray-200 sm:grid-cols-2">
                <div className="py-5 sm:border-r sm:border-gray-200 sm:pr-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Entity</p>
                  <p className="mt-2 text-sm font-medium text-charcoal">University of Swat</p>
                </div>
                <div className="border-t border-gray-200 py-5 sm:border-t-0 sm:pl-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Division</p>
                  <p className="mt-2 text-sm font-medium text-charcoal">
                    {faculty.division || dept.faculty}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{dept.name}</p>
                </div>
              </div>

              <section className="mt-8">
                <h2 className="mb-4 text-xl font-medium text-charcoal">Biography</h2>
                <div className="space-y-4 text-[15px] leading-7 text-gray-600">
                  {faculty.biography?.length ? (
                    faculty.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                  ) : (
                    <p>
                      {faculty.name} is listed as <strong className="text-charcoal">{faculty.title}</strong> at the {dept.name}, University of Swat.
                      Individual biography details are not included in the currently available published faculty records.
                    </p>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200">
          <details className="group border-b border-gray-200">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
              Education
              <span className="text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="grid gap-5 px-5 pb-6 sm:grid-cols-2 sm:px-8">
              {faculty.education?.length ? faculty.education.map((item) => (
                <div key={`${item.degree}-${item.institution}`}>
                  <h3 className="font-medium text-charcoal">{item.degree}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.institution}</p>
                  {item.year && <p className="mt-1 text-xs text-gray-500">{item.year}</p>}
                </div>
              )) : (
                <p className="text-sm leading-relaxed text-gray-600">Educational qualifications have not been published in the available official profile data.</p>
              )}
            </div>
          </details>

          <details className="group border-b border-gray-200">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
              Experience
              <span className="text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="grid gap-5 px-5 pb-6 sm:grid-cols-2 sm:px-8">
              {faculty.experience?.length ? faculty.experience.map((item) => (
                <div key={`${item.role}-${item.organization}`}>
                  <h3 className="font-medium text-charcoal">{item.role}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.organization}</p>
                  {item.period && <p className="mt-1 text-xs text-gray-500">{item.period}</p>}
                </div>
              )) : (
                <p className="text-sm leading-relaxed text-gray-600">Professional experience has not been published in the available official profile data.</p>
              )}
            </div>
          </details>

          <details open className="group border-b border-gray-200">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
              Research &amp; Publications
              <span className="text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="grid gap-8 px-5 pb-6 sm:grid-cols-2 sm:px-8">
              <section>
                <h3 className="flex items-center gap-2 font-medium text-charcoal">
                  <Microscope aria-hidden="true" size={17} className="text-brand" />
                  Research interests
                </h3>
                {faculty.researchInterests?.length ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {faculty.researchInterests.map((interest) => (
                      <li
                        key={interest}
                        className="border border-gray-200 bg-[#f7f8f6] px-3 py-2 text-sm text-gray-700"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    Research interests have not been published in the available official profile data.
                  </p>
                )}
              </section>

              <section>
                <h3 className="font-medium text-charcoal">Selected publications</h3>
                {faculty.publications?.length ? (
                  <ul className="mt-3 space-y-3">
                    {faculty.publications.map((publication) => (
                      <li
                        key={`${publication.title}-${publication.year ?? ""}`}
                        className="border-l-2 border-brand pl-4 text-sm leading-relaxed text-gray-700"
                      >
                        {publication.url ? (
                          <a
                            href={publication.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-1 font-medium text-brand hover:underline"
                          >
                            {publication.title}
                            <ExternalLink aria-hidden="true" size={13} className="mt-1 shrink-0" />
                          </a>
                        ) : (
                          <span className="font-medium text-charcoal">{publication.title}</span>
                        )}
                        {publication.journal && (
                          <span className="block text-gray-600">{publication.journal}</span>
                        )}
                        {publication.year && (
                          <span className="block text-xs text-gray-500">{publication.year}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    Publication records have not been published in the available official profile data.
                  </p>
                )}
              </section>
            </div>
          </details>

          <details open className="group border-b border-gray-200">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
              Academic Position
              <span className="text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="grid gap-4 px-5 pb-6 sm:grid-cols-2 sm:px-8">
              <div>
                <p className="text-sm font-medium text-charcoal">{faculty.title}</p>
                <p className="mt-1 text-sm text-gray-500">{dept.name}</p>
              </div>
              {faculty.email && (
                <a href={`mailto:${faculty.email}`} className="text-sm text-brand hover:underline">
                  {faculty.email}
                </a>
              )}
            </div>
          </details>

          {dept.vision && (
            <details className="group border-b border-gray-200">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
                Department Vision
                <span className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-gray-600 sm:px-8">{dept.vision}</p>
            </details>
          )}

          {dept.mission && (
            <details className="group border-b border-gray-200">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
                Department Mission
                <span className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-gray-600 sm:px-8">{dept.mission}</p>
            </details>
          )}

          {dept.programs.length > 0 && (
            <details className="group border-b border-gray-200">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-lg font-medium text-charcoal sm:px-8">
                Academic Programs
                <span className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="grid gap-2 px-5 pb-6 sm:grid-cols-2 sm:px-8">
                {dept.programs.map((program) => (
                  <Link
                    key={program.name}
                    href={`/programs?level=${program.level === "Undergraduate" ? "undergraduate" : program.level === "MS/MPhil" ? "ms-mphil" : "phd"}`}
                    className="flex items-center justify-between gap-3 border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:border-brand hover:text-brand"
                  >
                    <span>{program.name}</span>
                    <span className="text-xs text-gray-400">{program.level}</span>
                  </Link>
                ))}
              </div>
            </details>
          )}
        </div>
      </article>
    </InnerPageLayout>
  );
}
