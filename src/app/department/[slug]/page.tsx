import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  FlaskConical,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Quote,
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
import { cn } from "@/lib/utils";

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
    <div className="mb-7 max-w-2xl">
      <p className="eyebrow flex items-center gap-3 text-brand">
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-charcoal md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}

function MemberAvatar({
  name,
  image,
  size,
}: {
  name: string;
  image?: string;
  size: "sm" | "lg";
}) {
  const dimensions = size === "lg" ? "h-28 w-28 sm:h-32 sm:w-32" : "h-16 w-16";
  if (image) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full border border-line bg-gray-100",
          dimensions
        )}
      >
        <Image
          src={image}
          alt={name}
          fill
          unoptimized={Boolean(image.includes("uswat.edu.pk"))}
          referrerPolicy="no-referrer"
          className="object-cover"
          sizes={size === "lg" ? "128px" : "64px"}
        />
      </div>
    );
  }
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-pine font-heading font-semibold text-white/75",
        dimensions,
        size === "lg" ? "text-3xl" : "text-lg"
      )}
    >
      {facultyInitials(name)}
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

  const shortName = dept.name.replace(/^Department of\s+/i, "");
  const levels = Array.from(new Set(dept.programs.map((program) => program.level)));
  const hasCareers = Boolean(dept.careerPaths?.length || dept.admissionNotes?.length);
  const hod =
    dept.facultyMembers.find((member) =>
      /chairman|head of department/i.test(member.title)
    ) ?? dept.facultyMembers[0];
  const otherFaculty = dept.facultyMembers.filter((member) => member.name !== hod?.name);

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

  const facts = [
    { value: String(dept.programs.length), label: "Degree programs" },
    { value: String(dept.facultyMembers.length), label: "Faculty members" },
    { value: String(levels.length), label: "Degree levels" },
    { value: "Main", label: "Charbagh Campus" },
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
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,26,20,0.97)_0%,rgba(6,26,20,0.88)_42%,rgba(6,26,20,0.5)_75%,rgba(6,26,20,0.18)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pine-deep/80 to-transparent"
        />

        <div className="site-container relative pb-24 pt-9 sm:pb-28 lg:pt-12">
          <Link
            href="/departments"
            className="inline-flex w-fit items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold-soft"
          >
            <ArrowLeft className="h-4 w-4" />
            All Departments
          </Link>

          <div className="mt-8 max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-gold-soft">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {dept.faculty || "University of Swat"}
            </p>

            <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-semibold leading-[1.03] text-white sm:text-5xl xl:text-[4rem]">
              {dept.name}
            </h1>

            <p className="mt-5 line-clamp-3 max-w-2xl text-[15px] leading-relaxed text-white/85 md:text-lg">
              {dept.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={dept.programs.length ? "#programs" : "#overview"}
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-pine"
              >
                Explore Programs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <div className="site-container relative z-10 -mt-14">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line shadow-[0_18px_40px_-24px_rgba(10,47,36,0.35)] md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-white px-5 py-5 sm:px-6">
              <dt className="order-2 mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                {fact.label}
              </dt>
              <dd className="font-display text-2xl font-semibold leading-none text-charcoal">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <DepartmentSectionNav items={navItems} />

      <div className="site-container grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:py-14">
        <div className="min-w-0 divide-y divide-line">
          {/* Overview */}
          <section id="overview" className="scroll-mt-[190px] pb-10">
            <SectionHeader eyebrow="Overview" title="About the department" />
            <p className="whitespace-pre-line text-[15px] leading-8 text-ink-soft first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-brand">
              {dept.description}
            </p>

            {(dept.vision || dept.mission) && (
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {dept.vision && (
                  <div className="relative overflow-hidden rounded-2xl bg-pine p-6 text-white sm:p-7">
                    <Quote
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 h-20 w-20 text-white/5"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
                      Vision
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/85">{dept.vision}</p>
                  </div>
                )}
                {dept.mission && (
                  <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                      Mission
                    </p>
                    <p className="mt-3 text-sm leading-7 text-ink-soft">{dept.mission}</p>
                  </div>
                )}
              </div>
            )}

            {dept.objective && (
              <figure className="mt-6 border-l-2 border-brand bg-paper px-5 py-5">
                <figcaption className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Objective
                </figcaption>
                <blockquote className="mt-2 text-sm leading-7 text-ink-soft">
                  {dept.objective}
                </blockquote>
              </figure>
            )}
          </section>

          {/* Programs */}
          {dept.programs.length > 0 && (
            <section id="programs" className="scroll-mt-[190px] py-10">
              <SectionHeader
                eyebrow="Academics"
                title="Degree programs"
                description="Explore the programs offered by the department and open a program for its full details."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                {dept.programs.map((program) => (
                  <Link
                    key={program.name}
                    href={`/programs/${slugifyProgramName(program.name)}`}
                    className="group relative overflow-hidden rounded-xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_16px_36px_-20px_rgba(35,54,35,0.35)]"
                  >
                    <span className="absolute right-4 top-4 rounded-full border border-brand/20 bg-brand/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand">
                      {program.level}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 pr-20 font-display text-lg font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                      {program.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      View program
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Fee structure */}
          {fees.programs.length > 0 && (
            <section id="fees" className="scroll-mt-[190px] py-10">
              <SectionHeader
                eyebrow="Admissions"
                title="Fee structure"
                description={`Tuition and dues for ${shortName}, approved for the current academic session.`}
              />
              <div className="overflow-hidden rounded-xl border border-line bg-white">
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
                    <thead className="bg-pine text-xs uppercase tracking-wide text-white/75">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Program</th>
                        <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Level</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Admission Fee</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Per Semester</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">Annual Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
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
            <section id="curriculum" className="scroll-mt-[190px] py-10">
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
            <section id="faculty" className="scroll-mt-[190px] py-10">
              <SectionHeader
                eyebrow="People"
                title="Faculty members"
                description="Meet the teaching faculty of the department and open a profile for full details."
              />

              {hod && (
                <div className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand/40 sm:p-7">
                  <span className="absolute right-5 top-5 rounded-full bg-brand/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                    Head of Department
                  </span>
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <MemberAvatar name={hod.name} image={hod.image} size="lg" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-2xl font-semibold text-charcoal">
                        {hod.name}
                      </h3>
                      <p className="mt-1 text-sm text-ink-soft">{hod.title}</p>
                      {hod.email && (
                        <a
                          href={`mailto:${hod.email}`}
                          className="mt-2 inline-flex items-center gap-1.5 text-xs text-brand hover:underline"
                        >
                          <Mail className="h-3 w-3" /> {hod.email}
                        </a>
                      )}
                    </div>
                    <Link
                      href={`/faculty/${dept.id}/${slugifyFacultyName(hod.name)}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-brand/25 px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      Full profile <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {otherFaculty.length > 0 && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {otherFaculty.map((member) => {
                    const profileHref = `/faculty/${dept.id}/${slugifyFacultyName(member.name)}`;
                    return (
                      <div
                        key={member.name}
                        className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-all hover:border-brand hover:shadow-sm"
                      >
                        <MemberAvatar name={member.name} image={member.image} size="sm" />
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
                        </div>
                        <Link href={profileHref} aria-label={`View ${member.name} profile`}>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand" />
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Labs & facilities */}
          {dept.labs && dept.labs.length > 0 && (
            <section id="facilities" className="scroll-mt-[190px] py-10">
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
            <section id="careers" className="scroll-mt-[190px] py-10">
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
            <section id="achievements" className="scroll-mt-[190px] py-10">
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
          <div className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="bg-pine px-6 py-5 text-white">
              <p className="eyebrow text-gold-soft">Contact</p>
              <h2 className="mt-1 font-display text-xl font-semibold">Get in touch</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3 text-sm text-ink-soft">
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
                { label: "Campus map", href: "/campus-map" },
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
            <GraduationCap className="h-5 w-5 text-gold-soft" />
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

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-pine text-white">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
        />
        <div className="site-container relative flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-gold-soft">Admissions</p>
            <h2 className="mt-2 max-w-xl font-display text-3xl font-semibold leading-tight">
              Take the next step with {shortName}.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
              Applications for the next intake are open. Explore the admission guide or apply online in a few minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-pine"
            >
              Admission Guide
            </Link>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
