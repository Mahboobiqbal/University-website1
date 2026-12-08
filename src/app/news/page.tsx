import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { NEWS } from "@/data/home";

export const metadata = {
  title: "Newsroom | University of Swat",
  description: "Latest University of Swat news and official university updates.",
};

const articles = [NEWS.featured, ...NEWS.list];

export default function NewsPage() {
  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Official updates
            </p>
            <h1 className="mb-4 text-4xl font-light text-charcoal text-balance md:text-5xl">
              Newsroom
            </h1>
            <p className="leading-relaxed text-gray-600">
              Stories and announcements from the University of Swat. Visit the source article for
              the full official update.
            </p>
          </div>
          <Link
            href="/announcements"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
          >
            Official announcements <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {articles.map((article) => (
            <article key={article.href}>
              <Link
                href={article.href}
                className="group relative block aspect-square overflow-hidden rounded-xl border border-line/70 bg-green"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/75">
                    {article.date} {article.month}
                  </p>
                  <h2 className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-white sm:text-sm">
                    {article.title}
                  </h2>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
