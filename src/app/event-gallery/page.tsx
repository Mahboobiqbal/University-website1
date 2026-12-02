import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";

export const metadata: Metadata = { title: "Event Gallery | University of Swat" };

const events = [
  {
    title: "University seminar and academic engagement",
    src: "/uos/seminar.jpg",
    label: "Seminar",
  },
  {
    title: "Student and faculty campus event",
    src: "/uos/convocation.jpg",
    label: "Student life",
  },
  {
    title: "Academic council and faculty session",
    src: "/uos/academic-council.jpg",
    label: "Academic",
  },
];

export default function EventGalleryPage() {
  return (
    <InnerPageLayout>
      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="max-w-3xl">
          <p className="eyebrow text-brand">Campus events</p>
          <h1 className="text-h1 mt-3 font-semibold text-charcoal">Event Gallery</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Seminars, ceremonies and academic gatherings from across the University of Swat.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Link
              key={event.title}
              href="/events"
              className="group overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={event.src}
                  alt={event.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="eyebrow text-brand">{event.label}</p>
                <h2 className="mt-2 text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-brand">
                  {event.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
