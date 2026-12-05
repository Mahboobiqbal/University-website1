"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  slugifyFacultyName,
  slugifyProgramName,
  type Department,
} from "@/data/departments";
import type { DepartmentFees } from "@/data/department-fees";
import {
  CST_ACCREDITATIONS,
  CST_ALUMNI,
  CST_CONTACT,
  CST_EVENTS,
  CST_GALLERY,
  CST_HERO_DESCRIPTION,
  CST_LINKAGES,
  CST_MESSAGE,
  CST_NOTICES,
  CST_PROGRAMS,
  CST_TABS,
} from "@/data/cst-department";

interface CstDepartmentPageProps {
  dept: Department;
  fees: DepartmentFees;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const viewport = { once: true, margin: "-80px" } as const;

const CONTAINER = "mx-auto w-full max-w-[var(--site-max)] px-5 md:px-8";
const SECTION_SCROLL =
  "scroll-mt-[160px] sm:scroll-mt-[176px] xl:scroll-mt-[224px]";

const formatFee = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

const SectionHeading = ({
  eyebrow,
  title,
  action,
  dark = false,
  large = false,
  rule = false,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  action?: React.ReactNode;
  dark?: boolean;
  large?: boolean;
  rule?: boolean;
  className?: string;
}) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={viewport}
    variants={fadeUp}
    className={cn("flex flex-wrap items-end justify-between gap-4", className)}
  >
    <div>
      <p className={cn("eyebrow", dark ? "text-gold-soft" : "text-oxblood")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-2 font-display text-4xl font-semibold",
          dark ? "text-white" : "text-pine",
          large && "md:text-5xl"
        )}
      >
        {title}
      </h2>
      {rule && (
        <div
          aria-hidden="true"
          className="mt-4 h-px w-20 bg-gradient-to-r from-antique-gold to-transparent"
        />
      )}
    </div>
    {action}
  </motion.div>
);

const Reveal = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={viewport}
    variants={fadeUp}
    transition={{ duration: 0.5, ease: EASE, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const CstDepartmentPage = ({ dept, fees }: CstDepartmentPageProps) => {
  const [activeTab, setActiveTab] = React.useState<string>(CST_TABS[0].id);

  React.useEffect(() => {
    const updateActiveTab = () => {
      const marker = window.innerHeight * 0.35;
      let current: string = CST_TABS[0].id;
      for (const tab of CST_TABS) {
        const element = document.getElementById(tab.id);
        if (element && element.getBoundingClientRect().top <= marker) {
          current = tab.id;
        }
      }
      setActiveTab(current);
    };

    updateActiveTab();
    window.addEventListener("scroll", updateActiveTab, { passive: true });
    window.addEventListener("resize", updateActiveTab);
    return () => {
      window.removeEventListener("scroll", updateActiveTab);
      window.removeEventListener("resize", updateActiveTab);
    };
  }, []);

  const handleTabClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveTab(id);
  };

  const hod =
    dept.facultyMembers.find((member) => /chairman|head of department/i.test(member.title)) ??
    dept.facultyMembers[0];
  const orderedFaculty = hod
    ? [hod, ...dept.facultyMembers.filter((member) => member.name !== hod.name)]
    : dept.facultyMembers;

  const snapshot = [
    { label: "Faculty members", value: dept.facultyMembers.length },
    { label: "Programs", value: dept.programs.length },
    { label: "Upcoming events", value: CST_EVENTS.length },
  ];

  return (
    <div className="cst-page page-header-space overflow-x-clip bg-cst-mist text-pine">
      <div className="border-b border-pine/10 bg-white/70">
        <div className={cn(CONTAINER, "flex items-center gap-3 py-2.5")}>
          <Link
            href="/departments"
            aria-label="Back to all departments"
            className="grid h-8 w-8 place-items-center rounded-full border border-pine/15 bg-white text-pine transition-colors hover:border-pine/35 hover:text-oxblood"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.82rem] font-medium text-cst-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-oxblood">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-[13px] w-[13px] text-pine/35" />
              </li>
              <li>
                <Link href="/academics" className="transition-colors hover:text-oxblood">
                  Academics
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-[13px] w-[13px] text-pine/35" />
              </li>
              <li>
                <Link href="/departments" className="transition-colors hover:text-oxblood">
                  Departments
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-[13px] w-[13px] text-pine/35" />
              </li>
              <li aria-current="page" className="font-semibold text-pine">
                Computer &amp; Software Technology
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="relative isolate min-h-[52vh] overflow-hidden bg-pine-deep text-white">
        <Image
          src="/uos/department-cst/hero-campus.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_32%] opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(120deg,rgba(6,26,20,0.92)_20%,rgba(6,26,20,0.55)_100%)]"
        />

        <div
          className={cn(
            CONTAINER,
            "relative flex min-h-[52vh] flex-col justify-end pb-12 pt-10"
          )}
        >
          <Link
            href="/campuses"
            className="mb-6 inline-flex w-fit items-center gap-2 text-sm text-white/75 transition-colors hover:text-gold-soft"
          >
            <ArrowLeft className="h-4 w-4" />
            Main Campus
          </Link>

          <p className="eyebrow text-gold-soft">
            Main Campus · Physical, Numerical and Computational Sciences
          </p>

          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold text-white md:text-5xl">
            Department of Computer and Software Technology
          </h1>

          <p className="mt-4 max-w-3xl text-base text-white/80 md:text-lg">
            {CST_HERO_DESCRIPTION}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {CST_ACCREDITATIONS.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-antique-gold/35 bg-black/25 px-3 py-1.5 text-xs text-gold-soft"
              >
                <Award className="h-3.5 w-3.5" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-pine/10 bg-[linear-gradient(165deg,#ffffff_0%,#f4f7f5_55%,#f8f1e8_100%)]">
        <div
          className={cn(
            CONTAINER,
            "grid gap-10 py-14 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-16"
          )}
        >
          <Reveal className="mx-auto w-full max-w-[360px]">
            <div className="relative pb-[0.85rem]">
              <div className="hod-portrait-frame relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#092920,#134536)] shadow-[0_0_0_1px_rgba(212,181,106,0.45),0_0_0_6px_rgba(10,47,36,0.1),0_22px_48px_rgba(6,26,20,0.22)]">
                {hod?.image ? (
                  <Image
                    src={hod.image}
                    alt={hod.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 360px, 360px"
                    className="scale-[1.02] object-cover object-[center_16%]"
                  />
                ) : (
                  <div className="grid h-full place-items-center bg-pine text-4xl font-display text-gold-soft">
                    {hod?.name.charAt(0)}
                  </div>
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_55%,rgba(6,26,20,0.35)),linear-gradient(120deg,rgba(255,255,255,0.18),transparent_42%)]"
                />
              </div>
              <span className="absolute -bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-antique-gold/50 bg-pine px-[0.95rem] py-[0.45rem] text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-soft shadow-lg">
                Head of Department
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-oxblood">Message from</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-pine md:text-4xl">
              {hod?.name ?? "Head of Department"}
            </h2>
            <p className="mt-2 text-sm font-medium text-oxblood">
              {hod?.title ?? "Professor and Chairman"}
            </p>
            <span
              aria-hidden="true"
              className="mt-5 block h-px w-16 bg-antique-gold/70"
            />
            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-cst-muted md:text-lg">
              {CST_MESSAGE}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hod?.email && (
                <a
                  href={`mailto:${hod.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-pine/10 bg-white px-4 py-2.5 text-sm text-pine shadow-sm transition hover:border-antique-gold/40 hover:text-oxblood"
                >
                  <Mail className="h-[15px] w-[15px] text-antique-gold" />
                  {hod.email}
                </a>
              )}
              <Link
                href="/campuses"
                className="inline-flex items-center gap-2 rounded-full border border-pine/10 bg-white px-4 py-2.5 text-sm text-pine shadow-sm transition hover:border-antique-gold/40 hover:text-oxblood"
              >
                Main Campus
                <ArrowUpRight className="h-[15px] w-[15px] text-antique-gold" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <nav
        aria-label="Department sections"
        data-no-btn-motion
        className="sticky top-[96px] z-40 border-y border-pine/10 bg-cst-mist/95 backdrop-blur sm:top-[112px] xl:top-[160px]"
      >
        <div
          className={cn(
            CONTAINER,
            "flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {CST_TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(event) => handleTabClick(event, tab.id)}
              aria-current={activeTab === tab.id ? "true" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors",
                activeTab === tab.id
                  ? "border-antique-gold bg-white text-oxblood"
                  : "border-pine/10 bg-white text-pine hover:border-antique-gold/60 hover:text-oxblood"
              )}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      <section
        id="overview"
        className={cn(
          CONTAINER,
          SECTION_SCROLL,
          "grid gap-8 py-14 md:grid-cols-[1.2fr_0.8fr]"
        )}
      >
        <div>
          {[
            { title: "Vision", body: dept.vision },
            { title: "Mission", body: dept.mission },
            { title: "Objective", body: dept.objective },
          ]
            .filter((block) => Boolean(block.body))
            .map((block, index) => (
              <Reveal key={block.title}>
                <h2
                  className={cn(
                    "font-display text-3xl font-semibold text-pine",
                    index > 0 && "mt-10"
                  )}
                >
                  {block.title}
                </h2>
                <p className="mt-3 leading-relaxed text-cst-muted">{block.body}</p>
              </Reveal>
            ))}

          {dept.achievements && dept.achievements.length > 0 && (
            <Reveal>
              <h2 className="mt-10 font-display text-3xl font-semibold text-pine">
                Achievements
              </h2>
              <ul className="mt-4 space-y-2">
                {dept.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="rounded-xl bg-white px-4 py-3 text-sm text-cst-muted ring-1 ring-pine/5"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <aside className="space-y-4">
          <Reveal>
            <div className="rounded-[1.5rem] bg-pine p-6 text-white md:p-7">
              <p className="eyebrow text-gold-soft">Department Snapshot</p>
              <div className="mt-5 space-y-4 text-sm text-white/80">
                {snapshot.map((item, index) => (
                  <div
                    key={item.label}
                    className={cn(
                      "flex justify-between",
                      index < snapshot.length - 1 && "border-b border-white/10 pb-3"
                    )}
                  >
                    <span>{item.label}</span>
                    <strong className="font-semibold text-gold-soft">
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[1.4rem] border border-pine/10 bg-white p-6">
              <p className="eyebrow text-oxblood">Linkages</p>
              <ul className="mt-4 space-y-2 text-sm text-cst-muted">
                {CST_LINKAGES.map((linkage) => (
                  <li key={linkage}>• {linkage}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>
      </section>

      <section id="programs" className={cn(SECTION_SCROLL, CONTAINER, "pb-14")}>
        <SectionHeading
          eyebrow="Degree programs"
          title="Study pathways"
          className="mb-8"
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {CST_PROGRAMS.map((program, index) => (
            <Reveal
              key={program.name}
              delay={Math.min(index * 0.04, 0.2)}
              className="h-full"
            >
              <article className="flex h-full flex-col rounded-[1.35rem] border border-pine/10 bg-white p-6">
                <p className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.14em] text-oxblood">
                  <span>{program.level}</span>
                  <span aria-hidden="true" className="text-cst-muted/50">
                    •
                  </span>
                  <span className="normal-case tracking-normal text-cst-muted">
                    {program.meta}
                  </span>
                </p>

                <h3 className="mt-3 font-display text-2xl font-semibold text-pine">
                  {program.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cst-muted">
                  {program.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-pine">
                  {program.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span aria-hidden="true" className="text-antique-gold">
                        ▸
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/programs/${slugifyProgramName(program.name)}`}
                  className="mt-auto inline-flex pt-5 text-sm font-semibold text-oxblood transition-colors hover:text-oxblood-bright"
                >
                  {program.level === "Doctoral"
                    ? "Browse programs →"
                    : "Open full program details →"}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 rounded-[1.3rem] bg-white/60 p-6">
          <p className="eyebrow text-oxblood">Curriculum references</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {dept.curriculum.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-pine/15 bg-white px-4 py-2 text-sm text-pine transition-colors hover:border-antique-gold"
              >
                {item.title}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <a
              href={dept.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-pine/15 bg-white px-4 py-2 text-sm text-pine transition-colors hover:border-antique-gold"
            >
              Official department page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section id="labs" className={cn(SECTION_SCROLL, CONTAINER, "pb-14")}>
        <SectionHeading
          eyebrow="Labs & facilities"
          title="Teaching and research spaces"
          className="mb-8"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dept.labs?.map((lab, index) => (
            <Reveal
              key={lab.name}
              delay={Math.min(index * 0.05, 0.2)}
              className="h-full"
            >
              <article className="group h-full overflow-hidden rounded-[1.3rem] border border-pine/10 bg-white">
                <div className="relative h-40 overflow-hidden bg-cst-fog">
                  <Image
                    src={lab.image}
                    alt={lab.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-pine">
                    {lab.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cst-muted">
                    {lab.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id="faculty"
        className={cn(
          SECTION_SCROLL,
          "relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#134536_0%,#0a241c_42%,#06140f_100%)] py-16 text-white md:py-20"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-antique-gold/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-pine-soft/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-antique-gold/45 to-transparent"
        />

        <div className={cn(CONTAINER, "relative")}>
          <SectionHeading
            dark
            large
            rule
            eyebrow="Faculty"
            title="Meet the faculty"
            action={
              <span className="rounded-full border border-antique-gold/30 bg-white/5 px-4 py-2 text-sm text-gold-soft backdrop-blur-sm md:mb-1">
                {orderedFaculty.length} profiles
              </span>
            }
          />
          <p className="mt-4 max-w-2xl text-white/[0.72]">
            Mentors and researchers shaping the department — open a portrait for
            interests, publications and contact details.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {orderedFaculty.map((member, index) => {
              const featured = index === 0;
              const focus = member.researchInterests?.[0] ?? member.title;
              const profileHref = `/faculty/${dept.id}/${slugifyFacultyName(member.name)}`;

              return (
                <Reveal
                  key={member.name}
                  delay={Math.min(index * 0.04, 0.24)}
                  className={cn("h-full", featured && "sm:col-span-2")}
                >
                  <Link
                    href={profileHref}
                    className={cn(
                      "group relative flex h-full flex-col rounded-[1.6rem] border bg-[radial-gradient(ellipse_at_20%_0%,rgba(212,181,106,0.14),transparent_42%),linear-gradient(165deg,#143a2e,#0a241c_52%,#06140f)] p-[1.35rem] text-inherit shadow-[inset_0_1px_rgba(212,181,106,0.2),0_18px_40px_rgba(0,0,0,0.3)] transition duration-500 hover:-translate-y-1 hover:border-antique-gold/70 hover:shadow-[inset_0_1px_rgba(212,181,106,0.3),0_26px_52px_rgba(0,0,0,0.4),0_0_28px_rgba(212,181,106,0.14)]",
                      featured
                        ? "border-antique-gold/[0.52] lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-6 lg:px-[1.7rem] lg:py-[1.6rem]"
                        : "border-antique-gold/[0.34]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute right-[1.05rem] top-[0.95rem] font-display text-[0.9rem] font-semibold tracking-[-0.02em] text-gold-soft/70"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div
                      className={cn(
                        "flex flex-col items-center gap-4 text-center",
                        featured && "lg:min-w-[13.5rem]"
                      )}
                    >
                      <div
                        className={cn(
                          "relative h-[8.75rem] w-[8.75rem] shrink-0",
                          featured && "lg:h-[10.5rem] lg:w-[10.5rem]"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border-[1.5px] border-antique-gold/70 shadow-[0_0_0_6px_rgba(6,26,20,0.35)] transition duration-500 group-hover:border-antique-gold group-hover:shadow-[0_0_0_7px_rgba(212,181,106,0.12),0_0_24px_rgba(212,181,106,0.22)]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-[0.42rem] rounded-full border border-gold-soft/45 opacity-85"
                        />
                        <div className="absolute inset-[0.7rem] overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,#e8efea,#c5d4cb_70%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]">
                          {member.image ? (
                            <Image
                              src={member.image}
                              alt={member.name}
                              fill
                              sizes="168px"
                              className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center bg-[linear-gradient(145deg,#061a14,#0f3328)] font-display text-2xl text-gold-soft">
                              {member.name.charAt(0)}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex w-full flex-col items-center gap-[0.35rem]">
                        <p className="max-w-full truncate rounded-full border border-antique-gold/40 bg-antique-gold/[0.12] px-[0.72rem] py-[0.28rem] text-[0.64rem] font-semibold uppercase tracking-[0.08em] text-gold-soft">
                          {focus}
                        </p>
                        <h3
                          className={cn(
                            "font-display text-[1.22rem] font-semibold leading-[1.2] text-white",
                            featured && "lg:text-[1.55rem]"
                          )}
                        >
                          {member.name}
                        </h3>
                        <p className="max-w-[28ch] text-[0.82rem] leading-[1.4] text-white/[0.72]">
                          {member.title} · Computer &amp; Software Technology
                        </p>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "mt-4 flex flex-1 flex-col gap-[0.85rem] border-t border-antique-gold/[0.18] pt-4",
                        featured &&
                          "lg:mt-0 lg:min-h-[12rem] lg:border-l lg:border-t-0 lg:py-[0.2rem] lg:pl-6 lg:pt-[0.2rem]"
                      )}
                    >
                      {featured && member.biography?.[0] && (
                        <p className="line-clamp-4 text-[0.92rem] leading-[1.55] text-white/[0.72]">
                          {member.biography.join(" ")}
                        </p>
                      )}
                      {featured &&
                        member.researchInterests &&
                        member.researchInterests.length > 0 && (
                          <div className="flex flex-wrap gap-[0.4rem]">
                            {member.researchInterests.slice(0, 4).map((interest) => (
                              <span
                                key={interest}
                                className="rounded-full border border-antique-gold/[0.28] bg-antique-gold/[0.09] px-[0.65rem] py-[0.26rem] text-[0.7rem] leading-[1.2] text-gold-soft"
                              >
                                {interest}
                              </span>
                            ))}
                          </div>
                        )}
                      <span className="mt-auto inline-flex w-fit items-center gap-[0.4rem] rounded-full border border-antique-gold/[0.42] bg-antique-gold/[0.14] px-[0.9rem] py-[0.48rem] text-[0.78rem] font-semibold tracking-[0.04em] text-gold-soft transition duration-300 group-hover:gap-[0.55rem] group-hover:border-antique-gold/75 group-hover:bg-antique-gold/25 group-hover:text-white">
                        View profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="events" className={cn(SECTION_SCROLL, "py-14")}>
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Department Events"
            title="Seminars, workshops & activities"
            className="mb-8"
            action={
              <Link
                href="/events"
                className="text-sm font-medium text-pine transition-colors hover:text-oxblood"
              >
                All university events →
              </Link>
            }
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CST_EVENTS.map((event, index) => (
              <Reveal
                key={event.title}
                delay={Math.min(index * 0.05, 0.2)}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-[1.35rem] border border-pine/10 bg-white p-6">
                  <p className="eyebrow text-oxblood">{event.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-pine">
                    {event.title}
                  </h3>
                  <div className="mt-4 space-y-2 text-sm text-cst-muted">
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-[15px] w-[15px] text-antique-gold" />
                      {event.date}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-[15px] w-[15px] text-antique-gold" />
                      {event.venue}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-cst-muted">
                    {event.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className={cn(SECTION_SCROLL, CONTAINER, "py-14")}>
        <SectionHeading
          eyebrow="Department News"
          title="Notices & updates"
          className="mb-8"
          action={
            <Link
              href="/news"
              className="text-sm font-medium text-pine transition-colors hover:text-oxblood"
            >
              University news →
            </Link>
          }
        />

        <div className="divide-y divide-pine/10 border-y border-pine/10">
          {CST_NOTICES.map((notice) => (
            <Reveal key={notice.title}>
              <article className="py-6">
                <p className="text-sm text-cst-muted">{notice.month}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-pine">
                  {notice.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cst-muted">
                  {notice.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="careers" className={cn(SECTION_SCROLL, CONTAINER, "py-14")}>
        <SectionHeading
          eyebrow="Outcomes & admissions"
          title="Careers and entry guidance"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-[1.35rem] border border-pine/10 bg-white p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine/5 text-antique-gold">
                <BriefcaseBusiness className="h-[18px] w-[18px]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-pine">
                Career pathways
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cst-muted">
                {dept.careerPaths?.map((path) => (
                  <li key={path}>• {path}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/professional-development"
                  className="rounded-full border border-pine/15 px-[1.35rem] py-[0.7rem] text-[0.82rem] font-semibold tracking-[0.03em] text-pine transition-colors hover:border-antique-gold hover:text-oxblood"
                >
                  Professional development
                </Link>
                <Link
                  href="/programs"
                  className="rounded-full border border-pine/15 px-[1.35rem] py-[0.7rem] text-[0.82rem] font-semibold tracking-[0.03em] text-pine transition-colors hover:border-antique-gold hover:text-oxblood"
                >
                  Related programs
                </Link>
              </div>

              {fees.programs.length > 0 && (
                <details className="group mt-7 rounded-xl border border-pine/10 bg-cst-mist/60 px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-pine [&::-webkit-details-marker]:hidden">
                    Fee structure
                    <ChevronDown className="h-4 w-4 text-oxblood transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="text-[0.7rem] uppercase tracking-[0.08em] text-cst-muted/80">
                        <tr>
                          <th scope="col" className="pb-2 pr-3 font-semibold">
                            Program
                          </th>
                          <th scope="col" className="pb-2 pr-3 text-right font-semibold">
                            Admission
                          </th>
                          <th scope="col" className="pb-2 pr-3 text-right font-semibold">
                            Per sem
                          </th>
                          <th scope="col" className="pb-2 text-right font-semibold">
                            Annual
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pine/10">
                        {fees.programs.map((fee) => (
                          <tr key={`${fee.program}-${fee.level}`}>
                            <td className="py-2 pr-3 font-medium text-pine">
                              {fee.program}
                            </td>
                            <td className="whitespace-nowrap py-2 pr-3 text-right text-cst-muted">
                              {formatFee(fee.admissionFee)}
                            </td>
                            <td className="whitespace-nowrap py-2 pr-3 text-right text-cst-muted">
                              {formatFee(fee.perSemesterFee)}
                            </td>
                            <td className="whitespace-nowrap py-2 text-right font-semibold text-pine">
                              {formatFee(fee.annualFee)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <a
                    href="https://uswat.edu.pk/fee-structure/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-oxblood hover:underline"
                  >
                    Official fee page
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </details>
              )}
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-[1.35rem] bg-pine p-6 text-white">
              <p className="eyebrow text-gold-soft">Admission notes</p>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {dept.admissionNotes?.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Link
                  href="/apply"
                  className="rounded-full bg-antique-gold px-[1.35rem] py-[0.7rem] text-[0.82rem] font-semibold tracking-[0.03em] text-pine-deep transition-colors hover:bg-gold-soft"
                >
                  Apply Now
                </Link>
                <Link
                  href="/eligibility"
                  className="rounded-full border border-white/25 px-[1.35rem] py-[0.7rem] text-[0.82rem] font-semibold tracking-[0.03em] text-white transition-colors hover:border-antique-gold hover:text-gold-soft"
                >
                  Eligibility criteria
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section id="alumni" className={cn(SECTION_SCROLL, "bg-white py-14")}>
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Alumni"
            title={
              <>
                What Our <span className="text-oxblood">Alumni</span> Say
              </>
            }
            className="mb-10"
            action={
              <Link
                href="/alumni"
                className="text-sm font-medium text-pine transition-colors hover:text-oxblood"
              >
                Meet all alumni →
              </Link>
            }
          />

          <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {CST_ALUMNI.map((story, index) => (
              <Reveal key={story.name} delay={Math.min(index * 0.06, 0.18)}>
                <figure className="flex flex-col items-center text-center">
                  <div className="relative h-[13rem] w-[13rem] shrink-0 md:h-[15rem] md:w-[15rem] lg:h-[16rem] lg:w-[16rem]">
                    <Image
                      src="/uos/department-cst/brush-ring.png"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 208px, (max-width: 1024px) 240px, 256px"
                      className="object-contain"
                    />
                    <div className="absolute inset-[13%] overflow-hidden rounded-full bg-[#f4f1ec]">
                      {story.image ? (
                        <Image
                          src={story.image}
                          alt={story.name}
                          fill
                          sizes="(max-width: 768px) 154px, (max-width: 1024px) 178px, 190px"
                          className="object-cover object-[center_12%]"
                        />
                      ) : (
                        <div className="grid h-full place-items-center text-gold-soft">
                          <Users className="h-10 w-10" />
                        </div>
                      )}
                    </div>
                  </div>

                  <figcaption className="mt-7">
                    <h3 className="font-display text-2xl font-semibold text-pine">
                      {story.name}
                    </h3>
                    <p className="mt-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-oxblood">
                      {story.role}
                    </p>
                    <p className="mt-1 text-xs text-cst-muted">{story.company}</p>
                  </figcaption>
                  <blockquote className="mt-5 max-w-[20rem] text-[0.95rem] leading-relaxed text-cst-muted">
                    {story.quote}
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className={cn(SECTION_SCROLL, "bg-cst-mist py-14")}>
        <div className={CONTAINER}>
          <SectionHeading eyebrow="Gallery" title="Department moments" className="mb-8" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CST_GALLERY.map((item, index) => (
              <Reveal key={item.caption} delay={Math.min(index * 0.04, 0.2)}>
                <figure className="overflow-hidden rounded-[1.25rem] bg-white shadow-sm">
                  <div className="relative h-52 overflow-hidden bg-cst-fog">
                    <Image
                      src={item.image}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-cst-muted">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={cn(SECTION_SCROLL, CONTAINER, "py-14")}>
        <SectionHeading eyebrow="Contact" title="Department office" />

        <Reveal className="mt-8">
          <div className="grid gap-6 rounded-[1.5rem] border border-pine/10 bg-white p-7 md:grid-cols-2 md:p-9">
            <div>
              <p className="text-sm text-cst-muted">Chairperson / Head</p>
              <p className="mt-1 font-display text-2xl font-semibold text-pine">
                {hod?.name ?? "Head of Department"}
              </p>

              <div className="mt-6 space-y-3 text-sm text-cst-muted">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-antique-gold" />
                  <a
                    href={`mailto:${dept.contact.email}`}
                    className="transition-colors hover:text-oxblood"
                  >
                    {dept.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-antique-gold" />
                  <a
                    href={`tel:${CST_CONTACT.phone.replace(/[^+\d]/g, "")}`}
                    className="transition-colors hover:text-oxblood"
                  >
                    {CST_CONTACT.phone}
                  </a>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-antique-gold" />
                  {dept.contact.office}
                </p>
              </div>
            </div>

            <div className="rounded-[1.2rem] bg-cst-mist p-6">
              <p className="eyebrow text-oxblood">Office hours</p>
              <p className="mt-3 text-lg text-pine">{CST_CONTACT.hours}</p>
              <a
                href={CST_CONTACT.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pine transition-colors hover:text-oxblood"
              >
                Official university page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
