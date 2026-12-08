import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";

export const metadata = {
  title: "Campuses | University of Swat",
  description:
    "Find information about the University of Swat Main Campus and Women Campus.",
};

const campuses = [
  {
    id: "main-campus",
    slug: "main",
    name: "Main Campus",
    category: "Main campus",
    location: "Charbagh, Swat, Khyber Pakhtunkhwa",
    description:
      "The primary academic and administrative campus, home to the major faculties, teaching blocks, libraries, examinations, ORIC and student services.",
    image: "/uos/campus-main.jpg",
  },
  {
    id: "women-campus",
    slug: "women",
    name: "Women Campus",
    category: "Constituent campus",
    location: "Swat, Khyber Pakhtunkhwa",
    description:
      "A dedicated campus offering academic programs, campus services and support for women students of the Swat Valley.",
    image: "/uos/offices/women-campus.jpg",
  },
];

export default function CampusesPage() {
  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            University of Swat
          </p>
          <h1 className="mb-5 text-4xl font-light text-charcoal text-balance md:text-5xl">
            Our Campuses
          </h1>
          <p className="leading-relaxed text-gray-600">
            The university&apos;s academic community is based in Swat, with the Main Campus and
            administrative offices in Charbagh. Campus pages and announcements provide the latest
            information about each location.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {campuses.map((campus) => (
            <article
              id={campus.id}
              key={campus.id}
              className="group flex flex-col overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:border-brand hover:shadow-[0_14px_36px_rgba(35,54,35,0.1)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#233623]">
                <Image
                  src={campus.image}
                  alt={campus.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-brand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  {campus.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-medium text-charcoal">{campus.name}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                  <MapPin aria-hidden="true" size={15} className="shrink-0 text-brand" />
                  {campus.location}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {campus.description}
                </p>
                <Link
                  href={`/campuses/${campus.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  Explore campus
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
