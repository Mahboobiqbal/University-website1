import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  FileText,
  FlaskConical,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Users,
  Wallet,
} from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import {
  DepartmentSectionNav,
  type DepartmentNavItem,
} from "@/components/departments/department-section-nav";
import { CstDepartmentPage } from "@/components/departments/cst-department-page";
import {
  DEPARTMENTS,
  getDepartmentById,
  slugifyFacultyName,
  slugifyProgramName,
} from "@/data/departments";
import { facultyInitials } from "@/data/faculties";
import { getDepartmentFees, formatFee } from "@/data/department-fees";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEPARTMENTS.map((dept) => ({ slug: dept.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const dept = getDepartmentById(slug);
  return {
    title: dept ? `${dept.name} | University of Swat` : "Department | University of Swat",
    description: dept?.description.slice(0, 155) || "Department at University of Swat.",
  };
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 max-w-2xl">
      <p className="eyebrow text-brand">{eyebrow}</p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-charcoal md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}

export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const dept = getDepartmentById(slug);
  if (!dept) notFound();

  const fees = getDepartmentFees(dept.id, dept.programs);

  if (dept.id === "computer-software-technology") {
    return <CstDepartmentPage dept={dept} fees={fees} />;
  }

  const levels = Array.from(new Set(dept.programs.map((program) => program.level)));
  const hasCareers = Boolean(dept.careerPaths?.length || dept.admissionNotes?.length);

  const navItems: DepartmentNavItem[] = [
    { id: "overview", label: "Overview" },
    ...(dept.programs.length ? [{ id: "programs", label: "Programs" }] : []),
    ...(fees.programs.length ? [{ id: "fees", label: "Fee Structure" }] : []),
    ...(dept.curriculum.length ? [{ id: "curriculum", label: "Curriculum" }] : []),
    ...(dept.facultyMembers.length ? [{ id: "faculty", label: "Faculty" }] : []),
    ...(dept.labs?.length ? [{ id: "facilities", label: "Facilities" }] : []),
    ...(hasCareers ? [{ id: "careers", label: "Careers" }] : []),
    ...(dept.achievements?.length ? [{ id: "achievements", label: "Achievements" }] : []),
  ];

  return (
    <InnerPageLayout contentClassName="overflow-visible border-0 bg-transparent shadow-none sm:rounded-none">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-pine text-white">
        <Image
          src={dept.image}
          alt={dept.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,26,20,0.96)_0%,rgba(6,26,20,0.86)_40%,rgba(6,26,20,0.45)_72%,rgba(6,26,20,0.15)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-pine-deep/70 to-transparent"
        />

        <div className="relative px-5 py-12 sm:px-8 md:py-16 lg:px-12 lg:py-20">
          <div className="max-w-3xl">
            <Link
              href="/departments"
              className="mb-6 inline-flex w-fit items-center gap-2 text-sm text-white/75 transition-colors hover:text-gold-soft"
            >
              <ArrowLeft className="h-4 w-4" />
              All Departments
            </Link>

            <p className="eyebrow text-gold-soft">
              {dept.faculty || "University of Swat"}
            </p>

            <h1 className="mt-3 max-w-[22ch] font-display text-4xl font-semibold leading-[1.05] text-white md:text-5xl xl:text-6xl">
              {dept.name}
            </h1>

            <p className="mt-5 line-clamp-3 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              {dept.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {dept.programs.length > 0 && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm">
                  <GraduationCap className="h-3.5 w-3.5 text-gold-soft" />
                  {dept.programs.length} {dept.programs.length === 1 ? "program" : "programs"}
                  {levels.length > 0 && ` · ${levels.join(", ")}`}
                </span>
              )}
              {dept.facultyMembers.length > 0 && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm">
                  <Users className="h-3.5 w-3.5 text-gold-soft" />
                  {dept.facultyMembers.length} faculty members
                </span>
              )}
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-gold-soft" />
                Main Campus, Charbagh
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-pine"
              >
                Explore Programs
              </a>
            </div>
          </div>
        </div>
      </section>

      <DepartmentSectionNav items={navItems} />

      <div className="site-container grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:py-14">
        <div className="min-w-0 space-y-12">
          {/* Overview */}
          <section id="overview" className="scroll-mt-[190px]">
            <SectionHeader eyebrow="Overview" title="About the department" />
            <div className="whitespace-pre-line text-[15px] leading-7 text-ink-soft">
              {dept.description}
            </div>

            {(dept.vision || dept.mission) && (
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {dept.vision && (
                  <div className="rounded-xl bg-pine p-6 text-white shadow-[0_12px_30px_rgba(10,47,36,0.16)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">
                      Vision
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/85">{dept.vision}</p>
                  </div>
                )}
                {dept.mission && (
                  <div className="rounded-xl border border-line bg-white p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                      Mission
                    </p>
                    <p className="mt-3 text-sm leading-7 text-ink-soft">{dept.mission}</p>
                  </div>
                )}
              </div>
            )}

            {dept.objective && (
              <div className="mt-6 border-l-2 border-brand bg-mist/60 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Objective
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{dept.objective}</p>
              </div>
            )}
          </section>

          {/* Programs */}
          {dept.programs.length > 0 && (
            <section id="programs" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="Academics"
                title="Degree programs"
                description="Explore the programs offered by the department and open a program to see its details."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                {dept.programs.map((program) => (
                  <Link
                    key={program.name}
                    href={`/programs/${slugifyProgramName(program.name)}`}
                    className="group relative overflow-hidden rounded-xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
                  >
                    <span className="absolute right-4 top-4 rounded-full border border-brand/20 bg-brand/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand">
                      {program.level}
                    </span>
                    <GraduationCap className="h-6 w-6 text-brand" />
                    <h3 className="mt-4 pr-20 font-display text-lg font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                      {program.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      View program
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Fee structure */}
          {fees.programs.length > 0 && (
            <section id="fees" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="Admissions"
                title="Fee structure"
                description={`Tuition and dues for ${dept.name.replace(/^Department of |^Faculty of /, "")}.`}
              />
              <div className="overflow-hidden rounded-xl border border-line border-t-2 border-t-brand bg-white">
                <div className="flex items-start gap-3 border-b border-line bg-paper px-4 py-4 sm:px-5">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-charcoal">Semester and annual dues</p>
                    <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-ink-soft">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {fees.note}
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-white text-xs uppercase tracking-wide text-gray-600">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Program</th>
                        <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Level</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Admission Fee</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Per Semester</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Annual Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line bg-white">
                      {fees.programs.map((fee) => (
                        <tr key={`${fee.program}-${fee.level}`} className="transition-colors hover:bg-paper">
                          <td className="px-4 py-3.5 font-medium text-charcoal sm:px-5">{fee.program}</td>
                          <td className="px-4 py-3.5 sm:px-5">
                            <span className="inline-block rounded-full border border-brand/20 bg-brand/5 px-2 py-0.5 text-xs text-brand">
                              {fee.level}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right text-gray-600 sm:px-5">
                            {formatFee(fee.admissionFee)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right text-gray-600 sm:px-5">
                            {formatFee(fee.perSemesterFee)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold text-charcoal sm:px-5">
                            {formatFee(fee.annualFee)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white px-4 py-4 sm:px-5">
                  <p className="max-w-md text-xs leading-relaxed text-ink-soft">
                    One-time admission fee is payable at enrolment. Semester dues are charged twice a year.
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs font-medium">
                    <Link href="/fee-structure" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                      Official fee page <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a href="mailto:admissions@uswat.edu.pk" className="inline-flex items-center gap-1.5 text-brand hover:underline">
                      Ask Admissions
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Curriculum */}
          {dept.curriculum.length > 0 && (
            <section id="curriculum" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="Academics"
                title="Curriculum"
                description="Official curriculum documents for the department's programs."
              />
              <div className="space-y-2">
                {dept.curriculum.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg border border-line bg-white p-3.5 transition-colors hover:border-brand hover:bg-paper"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand/5 text-brand">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="flex-1 text-sm text-charcoal">{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-gray-400 transition-colors group-hover:text-brand" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Faculty */}
          {dept.facultyMembers.length > 0 && (
            <section id="faculty" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="People"
                title="Faculty members"
                description="Meet the teaching faculty of the department and open a profile for more details."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {dept.facultyMembers.map((member) => {
                  const profileHref = `/faculty/${dept.id}/${slugifyFacultyName(member.name)}`;
                  return (
                    <div
                      key={member.name}
                      className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-all hover:border-brand hover:shadow-sm"
                    >
                      {member.image ? (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-gray-100">
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            unoptimized={Boolean(member.image.includes("uswat.edu.pk"))}
                            referrerPolicy="no-referrer"
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-pine font-heading text-lg font-semibold text-white/75">
                          {facultyInitials(member.name)}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <Link
                          href={profileHref}
                          className="line-clamp-1 font-semibold text-charcoal transition-colors hover:text-brand"
                        >
                          {member.name}
                        </Link>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                          {member.title}
                        </p>
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-brand hover:underline"
                          >
                            <Mail className="h-3 w-3" />
                            Email
                          </a>
                        )}
                      </div>
                      <Link href={profileHref} aria-label={`View ${member.name} profile`}>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Labs & facilities */}
          {dept.labs && dept.labs.length > 0 && (
            <section id="facilities" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="Campus"
                title="Labs & facilities"
                description="Teaching and research spaces available to students of the department."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {dept.labs.map((lab) => (
                  <article key={lab.name} className="overflow-hidden rounded-xl border border-line bg-white">
                    <div className="relative h-40 overflow-hidden bg-gray-100">
                      <Image
                        src={lab.image}
                        alt={lab.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="flex items-center gap-2 font-semibold text-charcoal">
                        <FlaskConical className="h-4 w-4 text-brand" />
                        {lab.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{lab.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Careers */}
          {hasCareers && (
            <section id="careers" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader
                eyebrow="After graduation"
                title="Career pathways"
                description="Where graduates of this department can take their degree."
              />
              {dept.careerPaths && dept.careerPaths.length > 0 && (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {dept.careerPaths.map((path) => (
                    <li
                      key={path}
                      className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink-soft"
                    >
                      <Briefcase className="h-4 w-4 shrink-0 text-brand" />
                      {path}
                    </li>
                  ))}
                </ul>
              )}
              {dept.admissionNotes && dept.admissionNotes.length > 0 && (
                <div className="mt-5 rounded-xl border-l-2 border-brand bg-paper px-5 py-4">
                  <h3 className="text-sm font-semibold text-charcoal">Admission notes</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {dept.admissionNotes.map((note) => (
                      <li key={note} className="flex gap-2">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Achievements */}
          {dept.achievements && dept.achievements.length > 0 && (
            <section id="achievements" className="scroll-mt-[190px] border-t border-line pt-10">
              <SectionHeader eyebrow="Milestones" title="Achievements" />
              <ul className="grid gap-3 sm:grid-cols-2">
                {dept.achievements.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink-soft"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="rounded-xl border border-line border-t-2 border-t-brand bg-white p-6 shadow-sm">
            <p className="eyebrow text-brand">Contact</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-charcoal">Get in touch</h2>
            <div className="mt-4 space-y-3 text-sm text-ink-soft">
              {dept.contact.office && (
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {dept.contact.office}
                </p>
              )}
              {dept.contact.email && (
                <p className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <a href={`mailto:${dept.contact.email}`} className="break-all text-brand hover:underline">
                    {dept.contact.email}
                  </a>
                </p>
              )}
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              Contact the university <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-line bg-white p-6">
            <p className="eyebrow text-brand">Quick links</p>
            <ul className="mt-3 space-y-1">
              {[
                { label: "All departments", href: "/departments" },
                { label: "Admissions", href: "/admissions" },
                { label: "Fee structure", href: "/fee-structure" },
                { label: "Apply online", href: "/apply" },
                { label: "Faculty directory", href: "/faculties" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-2 rounded-md px-2 py-2 text-sm text-ink-soft transition-colors hover:bg-paper hover:text-brand"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-pine p-6 text-white">
            <BookOpen className="h-5 w-5 text-gold-soft" />
            <h2 className="mt-3 font-display text-xl font-semibold">Ready to apply?</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Admissions for the next intake are open. Check eligibility and submit your application online.
            </p>
            <Link
              href="/apply"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </InnerPageLayout>
  );
}
