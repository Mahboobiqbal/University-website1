import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { VC_MESSAGE } from "@/data/home";

export const metadata = {
  title: "Vice Chancellor's Message | University of Swat",
  description: `Message from ${VC_MESSAGE.name}, Vice Chancellor of the University of Swat.`,
};

export default function ViceChancellorPage() {
  return (
    <InnerPageLayout>
      <article className="mx-auto w-full max-w-[1120px]">
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="surface-card overflow-hidden rounded-[var(--radius-panel)] border border-line bg-[var(--green)] p-0 text-white shadow-soft lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={VC_MESSAGE.portrait}
                alt={VC_MESSAGE.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--green-2)] via-[var(--green)]/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xl font-semibold">{VC_MESSAGE.name}</p>
                <p className="mt-1 text-sm text-white/75">{VC_MESSAGE.title}</p>
              </div>
            </div>
          </section>

          <section className="surface-card rounded-[var(--radius-panel)] border border-line bg-surface p-6 shadow-soft sm:p-10 lg:col-span-7">
            <div className="flex flex-col justify-center">
              <Quote aria-hidden="true" size={30} className="mb-6 text-brand" />
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                A message from university leadership
              </p>
              <h1 className="mb-6 text-h2 text-balance text-charcoal md:text-3xl">
                {VC_MESSAGE.heading}
              </h1>
              <p className="text-base leading-relaxed text-ink-soft">{VC_MESSAGE.excerpt}</p>
              <p className="mt-5 leading-relaxed text-ink-soft">
                The University of Swat aims to grow as a center of academic excellence, research, and
                community engagement. The full message and current university updates are available
                through the official website.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href="https://uswat.edu.pk/vice-chancellors-message-2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  Read the official message <ArrowUpRight aria-hidden="true" size={16} />
                </a>
                <Link
                  href="/history"
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  History &amp; former Vice Chancellors <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </article>
    </InnerPageLayout>
  );
}
