import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronRight,
  FileText,
  FlaskConical,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Quote,
} from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import {
  DepartmentSectionNav,
  type DepartmentNavItem,
} from "@/components/departments/department-section-nav";
import { CstDepartmentPage } from "@/components/departments/cst-department-page";
import { HunerkadaDepartmentPage } from "@/components/departments/hunerkada-department-page";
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
    <div className="mb-5 max-w-2xl">
      <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
        <span aria-hidden="true" className="h-px w-6 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-xl font-semibold text-charcoal sm:text-2xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p>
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
  const dimensions = size === "lg" ? "h-24 w-24 sm:h-28 sm:w-28" : "h-12 w-12";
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
          sizes={size === "lg" ? "112px" : "48px"}
        />
      </div>
    );
  }
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-green font-semibold text-white/80",
        dimensions,
        size === "lg" ? "text-2xl" : "text-sm"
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

  if (dept.id === "hunerkada") {
    return <HunerkadaDepartmentPage />;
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
    { value: String(levels.length || 0), label: "Degree levels" },
    { value: "Charbagh", label: "Main campus" },
  ];

  return (
    <InnerPageLayout contentClassName="overflow-visible border-0 bg-transparent shadow-none sm:rounded-none">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#17231d] text-white">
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
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,32,26,0.96)_0%,rgba(16,32,26,0.86)_40%,rgba(16,32,26,0.52)_78%,rgba(16,32,26,0.22)_100%)]"
        />

        <div className="site-container relative pb-10 pt-6 sm:pb-12 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
            <Link href="/departments" className="transition-colors hover:text-white">Departments</Link>
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="text-white/90">{shortName}</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                {dept.faculty || "University of Swat"}
              </p>

              <h1 className="mt-4 max-w-[22ch] font-display text-3xl font-semibold leading-[1.08] text-white sm:text-4xl xl:text-5xl">
                {dept.name}
              </h1>

              <p className="mt-4 line-clamp-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                {dept.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-green transition-colors hover:bg-gold hover:text-charcoal"
                >
                  Apply now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={dept.programs.length ? "#programs" : "#overview"}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Explore programs
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/10">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-[#17231d]/65 px-4 py-3.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-lg font-semibold leading-none text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <DepartmentSectionNav items={navItems} />

      <div className="site-container grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 lg:py-10">
        <div className="min-w-0 divide-y divide-line">
          {/* Overview */}
          <section id="overview" className="scroll-mt-[190px] pb-8">
            <SectionHeader eyebrow="Overview" title="About the department" />
            <p className="whitespace-pre-line text-sm leading-7 text-ink-soft sm:text-[15px]">
              {dept.description}
            </p>

            {(dept.vision || dept.mission) && (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {dept.vision && (
                  <div className="relative overflow-hidden rounded-xl bg-green p-5 text-white">
                    <Quote aria-hidden="true" className="absolute -right-1 -top-1 h-16 w-16 text-white/5" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                      Vision
                    </p>
                    <p className="mt-2.5 text-sm leading-6 text-white/80">{dept.vision}</p>
                  </div>
                )}
                {dept.mission && (
                  <div className="rounded-xl border border-line bg-paper/40 p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                      Mission
                    </p>
                    <p className="mt-2.5 text-sm leading-6 text-ink-soft">{dept.mission}</p>
                  </div>
                )}
              </div>
            )}

            {dept.objective && (
              <figure className="mt-5 border-l-2 border-brand bg-paper/60 px-4 py-4">
                <figcaption className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Objective
                </figcaption>
                <blockquote className="mt-1.5 text-sm leading-6 text-ink-soft">
                  {dept.objective}
                </blockquote>
              </figure>
            )}
          </section>

          {/* Programs */}
          {dept.programs.length > 0 && (
            <section id="programs" className="scroll-mt-[190px] py-8">
              <SectionHeader
                eyebrow="Academics"
                title="Degree programs"
                description="Open a program to see curriculum, eligibility and semester-wise details."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                {dept.programs.map((program) => (
                  <Link
                    key={program.name}
                    href={`/programs/${slugifyProgramName(program.name)}`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-line bg-white p-4 transition-all duration-200 hover:border-brand/40 hover:shadow-card"
                  >
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                        {program.level}
                      </span>
                      <h3 className="mt-2 text-sm font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                        {program.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-soft/60 transition-colors group-hover:text-brand" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Fee structure */}
          {fees.programs.length > 0 && (
            <section id="fees" className="scroll-mt-[190px] py-8">
              <SectionHeader
                eyebrow="Admissions"
                title="Fee structure"
                description={`Indicative dues for ${shortName}. Confirm the current challan before payment.`}
              />
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="flex items-start gap-2.5 border-b border-line bg-paper/50 px-4 py-3 text-xs leading-relaxed text-ink-soft">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                  <p>{fees.note}</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-paper text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Program</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Admission</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Per semester</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Annual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {fees.programs.map((fee) => (
                        <tr key={`${fee.program}-${fee.level}`} className="transition-colors hover:bg-paper/50">
                          <td className="px-4 py-3 font-medium text-charcoal">{fee.program}</td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold text-brand">
                              {fee.level}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-ink-soft">{formatFee(fee.admissionFee)}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-ink-soft">{formatFee(fee.perSemesterFee)}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-charcoal">{formatFee(fee.annualFee)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs">
                  <p className="text-ink-soft">One-time admission fee at enrolment; semester dues charged twice a year.</p>
                  <Link href="/fee-structure" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                    Full fee structure <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Curriculum */}
          {dept.curriculum.length > 0 && (
            <section id="curriculum" className="scroll-mt-[190px] py-8">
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
                    className="group flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3 transition-colors hover:border-brand/40 hover:bg-paper/40"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="flex-1 text-sm text-charcoal">{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-soft/50 transition-colors group-hover:text-brand" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Faculty */}
          {dept.facultyMembers.length > 0 && (
            <section id="faculty" className="scroll-mt-[190px] py-8">
              <SectionHeader
                eyebrow="People"
                title="Faculty"
                description="Teaching faculty of the department. Open a profile for full details."
              />

              {hod && (
                <div className="flex flex-col gap-4 rounded-xl border border-line bg-white p-5 sm:flex-row sm:items-center">
                  <MemberAvatar name={hod.name} image={hod.image} size="lg" />
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex rounded-full bg-brand/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                      Head of Department
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-charcoal">{hod.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-soft">{hod.title}</p>
                    {hod.email && (
                      <a href={`mailto:${hod.email}`} className="mt-2 inline-flex items-center gap-1.5 text-xs text-brand hover:underline">
                        <Mail className="h-3 w-3" /> {hod.email}
                      </a>
                    )}
                  </div>
                  <Link
                    href={`/faculty/${dept.id}/${slugifyFacultyName(hod.name)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand/25 px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    Full profile <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {otherFaculty.length > 0 && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {otherFaculty.map((member) => {
                    const profileHref = `/faculty/${dept.id}/${slugifyFacultyName(member.name)}`;
                    return (
                      <Link
                        key={member.name}
                        href={profileHref}
                        className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-brand/30"
                      >
                        <MemberAvatar name={member.name} image={member.image} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-charcoal transition-colors group-hover:text-brand">
                            {member.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-ink-soft">{member.title}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft/40 group-hover:text-brand" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Labs & facilities */}
          {dept.labs && dept.labs.length > 0 && (
            <section id="facilities" className="scroll-mt-[190px] py-8">
              <SectionHeader
                eyebrow="Campus"
                title="Labs & facilities"
                description="Teaching and research spaces available to students of the department."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {dept.labs.map((lab) => (
                  <article key={lab.name} className="overflow-hidden rounded-xl border border-line bg-white">
                    <div className="relative h-40 overflow-hidden bg-mist">
                      <Image
                        src={lab.image}
                        alt={lab.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                        <FlaskConical className="h-4 w-4 text-brand" />
                        {lab.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{lab.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Careers */}
          {hasCareers && (
            <section id="careers" className="scroll-mt-[190px] py-8">
              <SectionHeader
                eyebrow="After graduation"
                title="Career pathways"
                description="Where graduates of this department can take their degree."
              />
              {dept.careerPaths && dept.careerPaths.length > 0 && (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {dept.careerPaths.map((path) => (
                    <li key={path} className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink-soft">
                      <Briefcase className="h-4 w-4 shrink-0 text-brand" />
                      {path}
                    </li>
                  ))}
                </ul>
              )}
              {dept.admissionNotes && dept.admissionNotes.length > 0 && (
                <div className="mt-4 rounded-xl border border-line bg-paper/50 p-4">
                  <h3 className="text-sm font-semibold text-charcoal">Admission notes</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {dept.admissionNotes.map((note) => (
                      <li key={note} className="flex gap-2">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Achievements */}
          {dept.achievements && dept.achievements.length > 0 && (
            <section id="achievements" className="scroll-mt-[190px] py-8">
              <SectionHeader eyebrow="Milestones" title="Achievements" />
              <ul className="grid gap-3 sm:grid-cols-2">
                {dept.achievements.map((item) => (
                  <li key={item} className="flex gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink-soft">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Contact</p>
            <h2 className="mt-1.5 text-base font-semibold text-charcoal">Get in touch</h2>
            <div className="mt-4 space-y-3 text-sm text-ink-soft">
              {dept.contact.office && (
                <p className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{dept.contact.office}</span>
                </p>
              )}
              {dept.contact.email && (
                <p className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <a href={`mailto:${dept.contact.email}`} className="break-all text-brand hover:underline">
                    {dept.contact.email}
                  </a>
                </p>
              )}
            </div>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline">
              Contact the university <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Quick links</p>
            <ul className="mt-3 space-y-0.5">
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
                    <ArrowRight className="h-3.5 w-3.5 text-ink-soft/40 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-green p-5 text-white">
            <GraduationCap className="h-5 w-5 text-gold-soft" />
            <h2 className="mt-3 text-base font-semibold">Ready to apply?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/75">
              Check eligibility and submit your application online.
            </p>
            <Link
              href="/apply"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-green transition-colors hover:bg-gold hover:text-charcoal"
            >
              Apply now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Closing CTA */}
      <section className="border-t border-line bg-paper/60">
        <div className="site-container flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Admissions</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-charcoal">
              Take the next step with {shortName}.
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-soft">
              Explore the admission guide or start your application online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Apply now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-lg border border-brand/30 px-5 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
            >
              Admission guide
            </Link>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
