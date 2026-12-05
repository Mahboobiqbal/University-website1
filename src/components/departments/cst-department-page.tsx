"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Beaker,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  FileText,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { Department } from "@/data/departments";
import type { DepartmentFees } from "@/data/department-fees";

interface CstDepartmentPageProps {
  dept: Department;
  fees: DepartmentFees;
}

const formatFee = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const viewport = { once: true, margin: "-60px" } as const;

const AnimatedNumber = ({ value }: { value: number }) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return <span ref={ref}>{!inView ? value : display}</span>;
};

const SectionHeading = ({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) => (
  <motion.div variants={fadeUp} className="mb-4" id={id}>
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
    <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">{title}</h2>
  </motion.div>
);

export const CstDepartmentPage = ({ dept, fees }: CstDepartmentPageProps) => {
  const stats = [
    { label: "Faculty", value: dept.facultyMembers.length, icon: Users },
    { label: "Programs", value: dept.programs.length, icon: BookOpen },
    { label: "Achievements", value: dept.achievements?.length ?? 0, icon: Trophy },
    { label: "Labs", value: dept.labs?.length ?? 0, icon: Beaker },
  ];

  const hod = dept.facultyMembers.find((member) =>
    /chairman|head of department|\bhod\b/i.test(member.title)
  );
  const otherFaculty = dept.facultyMembers.filter((member) => member.name !== hod?.name);
  const hodPhd = hod?.education?.find((item) => item.degree.toLowerCase().startsWith("phd"));

  const bsCount = dept.programs.filter((p) => p.level === "Undergraduate").length;

  const headingBreak = dept.name.lastIndexOf(" and ");
  const headingLead = headingBreak > 0 ? dept.name.slice(0, headingBreak + 5).trim() : dept.name;
  const headingTail = headingBreak > 0 ? dept.name.slice(headingBreak + 5).trim() : "";

  const descriptionBreak = dept.description.indexOf("Undergraduate pathways");
  const descriptionLead =
    descriptionBreak > 0 ? dept.description.slice(0, descriptionBreak).trim() : dept.description;
  const descriptionTail = descriptionBreak > 0 ? dept.description.slice(descriptionBreak).trim() : "";

  return (
    <div className="bg-white text-charcoal">
      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={dept.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative mx-auto max-w-[var(--site-max)] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <Link
            href="/departments"
            className="group inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All Departments
          </Link>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">{dept.faculty}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {headingLead}
              {headingTail && (
                <>
                  <br />
                  {headingTail}
                </>
              )}
            </h1>
            <div className="mt-6 border-l-2 border-white/40 pl-4 max-w-[90ch]">
              <p className="text-sm leading-8 text-white/90 sm:text-base sm:leading-8">
                {descriptionLead}
              </p>
              {descriptionTail && (
                <p className="mt-3 text-sm leading-8 text-white/80 sm:text-base sm:leading-8">
                  {descriptionTail}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                `${bsCount} BS pathways`,
                "MS & PhD Computer Science",
                "NCEAC accredited",
              ].map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center gap-1.5 border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-white"
                >
                  {highlight}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#programs"
                className="group inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-gray-100"
              >
                Explore Programs
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="border-b border-[#e7e5df]">
        <div className="mx-auto max-w-[var(--site-max)] px-5 py-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <stat.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-2xl font-semibold leading-none text-charcoal">
                    <AnimatedNumber value={stat.value} />
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-gray-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT STRIP ================= */}
      <section className="border-b border-[#e7e5df] bg-[#fafaf8]">
        <div className="mx-auto max-w-[var(--site-max)] px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                {dept.contact.office}
              </span>
              <a href={`mailto:${dept.contact.email}`} className="flex items-center gap-2 text-brand hover:underline">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {dept.contact.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <Link href="/admissions" className="text-brand hover:underline">How to Apply</Link>
              <Link href="#fee-structure" className="text-brand hover:underline">Fee Structure</Link>
              <Link href="/contact" className="text-brand hover:underline">Visit Campus</Link>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <div className="mx-auto max-w-[var(--site-max)] px-5 py-8 sm:px-8 lg:px-12">
        <div className="space-y-8">
          {/* Vision & Mission */}
          {(dept.vision || dept.mission) && (
            <section className="grid gap-4 md:grid-cols-2">
              {dept.vision && (
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  variants={fadeUp}
                  className="border-l-2 border-brand bg-[#fafaf8] p-5"
                >
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-brand" aria-hidden="true" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Vision</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-gray-700">{dept.vision}</p>
                </motion.div>
              )}
              {dept.mission && (
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  variants={fadeUp}
                  className="border-l-2 border-[#d4d4d8] bg-[#fafaf8] p-5"
                >
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-gray-500" aria-hidden="true" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">Mission</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-gray-700">{dept.mission}</p>
                </motion.div>
              )}
            </section>
          )}

          {/* Programs */}
          {dept.programs.length > 0 && (
            <motion.section
              id="programs"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger}
              className="scroll-mt-24"
            >
              <SectionHeading eyebrow="Academics" title="Degree Programs" />
              <div className="flex flex-wrap gap-3">
                {dept.programs.map((program, index) => (
                  <motion.div key={program.name} variants={fadeUp} className="min-w-[260px] flex-1">
                    <Link
                      href={`/programs/${slugify(program.name)}`}
                      className="group flex h-full flex-col justify-between border border-[#e7e5df] p-4 transition-colors hover:border-brand"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-brand">{String(index + 1).padStart(2, "0")}</span>
                          <ArrowUpRight className="h-4 w-4 text-gray-300 transition-colors group-hover:text-brand" />
                        </div>
                        <h3 className="mt-2 text-base font-medium text-charcoal group-hover:text-brand">
                          {program.name}
                        </h3>
                      </div>
                      <span className="mt-3 inline-block text-xs text-gray-500">{program.level}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Fees */}
          {fees.programs.length > 0 && (
            <motion.section
              id="fee-structure"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger}
              className="scroll-mt-24"
            >
              <SectionHeading eyebrow="Investment" title="Fee Structure" />
              <motion.div variants={fadeUp} className="overflow-hidden border border-[#e7e5df]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#fafaf8] text-xs uppercase tracking-wide text-gray-600">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Program</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Admission</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Per Sem</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Annual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7e5df]">
                      {fees.programs.map((fee) => (
                        <tr key={`${fee.program}-${fee.level}`} className="transition-colors hover:bg-[#fafaf8]">
                          <td className="px-4 py-3 font-medium text-charcoal">{fee.program}</td>
                          <td className="px-4 py-3 text-gray-600">{fee.level}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-gray-600">{formatFee(fee.admissionFee)}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-gray-600">{formatFee(fee.perSemesterFee)}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-charcoal">{formatFee(fee.annualFee)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e5df] px-4 py-3">
                  <p className="text-xs text-gray-500">One-time admission fee at enrolment; semester dues twice a year.</p>
                  <div className="flex gap-4 text-xs font-medium">
                    <a href="https://uswat.edu.pk/fee-structure/" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                      Official fee page
                    </a>
                    <a href="mailto:admissions@uswat.edu.pk" className="text-brand hover:underline">
                      Ask Admissions
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* Curriculum */}
          {dept.curriculum.length > 0 && (
            <motion.section
              id="curriculum"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger}
              className="scroll-mt-24"
            >
              <SectionHeading eyebrow="Scheme of Studies" title="Curriculum Documents" />
              <div className="space-y-2">
                {dept.curriculum.map((item) => (
                  <motion.div key={item.url} variants={fadeUp}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 border border-[#e7e5df] px-4 py-3 transition-colors hover:border-brand"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span className="flex-1 text-sm text-charcoal group-hover:text-brand">{item.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-brand" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Faculty */}
          {dept.facultyMembers.length > 0 && (
            <motion.section
              id="faculty"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger}
              className="scroll-mt-24"
            >
              <SectionHeading eyebrow="Our People" title="Faculty Members" />

              {hod && (
                <motion.div variants={fadeUp} className="mb-4 flex flex-col gap-4 border border-[#e7e5df] p-5 sm:flex-row">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden border border-gray-200 bg-gray-100">
                    <Image
                      src={hod.image}
                      alt={hod.name}
                      fill
                      unoptimized={Boolean(hod.image?.includes("uswat.edu.pk"))}
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                      sizes="128px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-brand" aria-hidden="true" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Head of Department</p>
                    </div>
                    <h3 className="mt-1 text-xl font-semibold text-charcoal">{hod.name}</h3>
                    <p className="text-sm text-gray-500">{hod.title}</p>
                    {hodPhd && (
                      <p className="mt-1 text-xs text-gray-500">
                        {hodPhd.degree} · {hodPhd.institution}
                        {hodPhd.year ? `, ${hodPhd.year}` : ""}
                      </p>
                    )}
                    {hod.researchInterests && hod.researchInterests.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {hod.researchInterests.slice(0, 4).map((interest) => (
                          <span key={interest} className="border border-[#e7e5df] px-2 py-0.5 text-[11px] text-gray-600">
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 flex flex-wrap gap-3 text-sm">
                      <Link href={`/faculty/${dept.id}/${slugify(hod.name)}`} className="font-medium text-brand hover:underline">
                        View profile
                      </Link>
                      <a href={`mailto:${hod.email}`} className="text-gray-500 hover:text-brand">
                        {hod.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}

              {otherFaculty.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {otherFaculty.map((member) => (
                    <motion.div
                      key={member.name}
                      variants={fadeUp}
                      className="flex items-center gap-3 border border-[#e7e5df] p-3 transition-colors hover:border-brand"
                    >
                      {member.image ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-gray-200 bg-gray-100">
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            unoptimized={Boolean(member.image?.includes("uswat.edu.pk"))}
                            referrerPolicy="no-referrer"
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-200 bg-gray-100 text-sm font-medium text-gray-500">
                          {member.name.charAt(0)}
                        </div>
                      )}
                      <Link href={`/faculty/${dept.id}/${slugify(member.name)}`} className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium text-charcoal hover:text-brand">{member.name}</h3>
                        <p className="text-xs text-gray-500">{member.title}</p>
                      </Link>
                      {member.email && (
                        <a href={`mailto:${member.email}`} className="text-xs text-gray-500 hover:text-brand" aria-label={`Email ${member.name}`}>
                          Email
                        </a>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {/* Objective & Achievements */}
          {(dept.objective || (dept.achievements && dept.achievements.length > 0)) && (
            <section className="grid gap-6 md:grid-cols-2">
              {dept.objective && (
                <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={stagger}>
                  <SectionHeading eyebrow="Purpose" title="Objective" />
                  <motion.p variants={fadeUp} className="text-sm leading-6 text-gray-600 sm:text-base sm:leading-7 max-w-prose">{dept.objective}</motion.p>
                </motion.section>
              )}
              {dept.achievements && dept.achievements.length > 0 && (
                <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={stagger}>
                  <SectionHeading eyebrow="Milestones" title="Achievements" />
                  <ul className="space-y-2">
                    {dept.achievements.map((item) => (
                      <motion.li key={item} variants={fadeUp} className="flex items-start gap-2 text-sm leading-7 text-gray-700">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.section>
              )}
            </section>
          )}

          {/* Labs */}
          {dept.labs && dept.labs.length > 0 && (
            <motion.section id="labs" initial="hidden" whileInView="show" viewport={viewport} variants={stagger} className="scroll-mt-24">
              <SectionHeading eyebrow="Hands-on Learning" title="Labs & Facilities" />
              <div className="flex flex-wrap gap-4">
                {dept.labs.map((lab) => (
                  <motion.article key={lab.name} variants={fadeUp} className="min-w-[280px] flex-1 border border-[#e7e5df]">
                    <div className="relative h-40 overflow-hidden bg-gray-100">
                      <Image
                        src={lab.image}
                        alt={lab.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-charcoal">{lab.name}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-gray-600">{lab.description}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          )}

          {/* Career paths */}
          {dept.careerPaths && dept.careerPaths.length > 0 && (
            <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={stagger}>
              <SectionHeading eyebrow="After Graduation" title="Career Pathways" />
              <ul className="flex flex-wrap gap-2">
                {dept.careerPaths.map((path) => (
                  <motion.li key={path} variants={fadeUp} className="border border-[#e7e5df] px-3 py-1.5 text-sm text-gray-700">
                    {path}
                  </motion.li>
                ))}
              </ul>
              {dept.admissionNotes && dept.admissionNotes.length > 0 && (
                <motion.div variants={fadeUp} className="mt-4 border-l-2 border-brand bg-[#fafaf8] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-medium text-charcoal">
                    <Info className="h-4 w-4 text-brand" aria-hidden="true" />
                    Admission Notes
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm leading-6 text-gray-600">
                    {dept.admissionNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.section>
          )}
        </div>
      </div>
    </div>
  );
};
