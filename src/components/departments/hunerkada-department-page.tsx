import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brush,
  GraduationCap,
  Mail,
  Palette,
  Sparkles,
} from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { getDepartmentById } from "@/data/departments";
import { facultyInitials } from "@/data/faculties";

function PersonPhoto({ name, image }: { name: string; image: string }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-cover object-top"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#efe8dd] text-lg font-semibold tracking-[0.08em] text-brand">
      {facultyInitials(name)}
    </div>
  );
}

export function HunerkadaDepartmentPage() {
  const dept = getDepartmentById("hunerkada");
  if (!dept) return null;

  const highlights = [
    {
      icon: Palette,
      title: "Fine Arts",
      text: "A foundation in visual expression, observation, and creative practice.",
    },
    {
      icon: Brush,
      title: "Design",
      text: "Design thinking that connects ideas, craft, and real-world communication.",
    },
    {
      icon: Sparkles,
      title: "Creative culture",
      text: "A space for artistic growth, exhibitions, and cultural engagement.",
    },
  ];

  return (
    <InnerPageLayout contentClassName="overflow-visible border-0 bg-transparent shadow-none sm:rounded-none">
      <section className="relative overflow-hidden bg-[#1a1a16] text-white">
        <div className="absolute inset-0">
          <Image
            src="/uos/gallery/fb-05-nclcc-hall.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171612]/95 via-[#1a1915]/80 to-[#1a1915]/35" />
        </div>

        <div className="site-container relative py-10 sm:py-12 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
            Centre of Excellence &middot; University of Swat
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Hunerkada
                <span className="mt-2 block text-2xl font-medium text-white/80 sm:text-3xl lg:text-4xl">
                  Art &amp; Culture
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                {dept.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#1a1a16] transition-colors hover:bg-gold hover:text-charcoal"
                >
                  Apply now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#programs"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Explore programs
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                At a glance
              </p>
              <dl className="mt-4 space-y-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-sm text-white/65">Programs</dt>
                  <dd className="text-sm font-semibold text-white">{dept.programs.length} undergraduate</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-sm text-white/65">Focus</dt>
                  <dd className="text-sm font-semibold text-white">Fine Arts &amp; Design</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-sm text-white/65">Team</dt>
                  <dd className="text-sm font-semibold text-white">{dept.facultyMembers.length} mentors</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-white/65">Contact</dt>
                  <dd className="text-sm font-semibold text-white">{dept.contact.email || "University of Swat"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="site-container py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              <span aria-hidden="true" className="h-px w-6 bg-gold" />
              About the center
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
              A place to learn, create, and grow.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              Hunerkada brings art and design education to the University of Swat, giving students
              a professional space to develop skill, confidence, and creative identity.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${dept.contact.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-brand underline decoration-brand/25 underline-offset-4 hover:decoration-brand"
              >
                <Mail className="h-4 w-4" />
                {dept.contact.email}
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-line bg-white p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/8 text-brand">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-charcoal">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        <section id="programs" className="mt-14 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                Programs
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                Undergraduate programs
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Two four-year degree programs designed for aspiring artists and designers.
              </p>
            </div>
            <Link
              href="/programs?level=undergraduate"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-hover"
            >
              All programs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {dept.programs.map((program, index) => {
              const Icon = index === 0 ? Palette : Brush;
              return (
                <div
                  key={program.name}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all hover:border-brand/25 hover:shadow-card"
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-[3rem] bg-paper" aria-hidden="true" />
                  <div className="relative">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a1a16] text-gold-soft">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {program.level} &middot; 4-year degree
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-charcoal">
                      {program.name.replace(" 4-Year Degree Programme", "")}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                      {index === 0
                        ? "Build strong foundations in drawing, visual language, and artistic practice."
                        : "Learn practical design skills with creativity, concept, and purpose."}
                    </p>
                    <div className="mt-5">
                      <Link
                        href="/apply"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
                      >
                        Apply for this program
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="team" className="mt-14 scroll-mt-24">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              <span aria-hidden="true" className="h-px w-6 bg-gold" />
              Team
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
              Mentors &amp; coordinators
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              The people guiding Hunerkada’s creative and academic direction.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dept.facultyMembers.map((member) => (
              <div key={member.name} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[4/4.5] bg-paper">
                  <PersonPhoto name={member.name} image={member.image} />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-charcoal">{member.name}</h3>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{member.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="curriculum" className="mt-14 scroll-mt-24">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                Curriculum
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-charcoal sm:text-2xl">
                Study framework
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
                Hunerkada follows the HEC curriculum framework for Fine Arts and Design, supporting
                a structured and recognized academic pathway.
              </p>
              <div className="mt-5 space-y-3">
                {dept.curriculum.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-paper/40 px-4 py-3.5 text-sm font-medium text-charcoal transition-colors hover:border-brand/25 hover:text-brand"
                  >
                    <span className="flex items-center gap-3">
                      <BookOpen aria-hidden="true" className="h-4 w-4 text-brand" />
                      {item.title}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-soft/50 group-hover:text-brand" />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand/15 bg-brand/[0.04] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Admissions</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-charcoal">Start your creative journey</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Explore admissions, fee details, and the application process at University of Swat.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  Apply now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/fee-structure"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-brand/25 hover:text-brand"
                >
                  Fee structure
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-brand/25 hover:text-brand"
                >
                  Contact
                </Link>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-ink-soft">
                <GraduationCap aria-hidden="true" className="h-4 w-4 text-brand" />
                University of Swat, Swat, KP
              </div>
            </div>
          </div>
        </section>
      </div>
    </InnerPageLayout>
  );
}
