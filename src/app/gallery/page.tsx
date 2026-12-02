import { Metadata } from "next";
import Image from "next/image";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";

export const metadata: Metadata = { title: "Media Gallery | University of Swat" };

const images: { title: string; src: string }[] = [
  { title: "Campus", src: "/uos/campus-main.jpg" },
  { title: "Campus Grounds", src: "/uos/campus-detail.jpg" },
  { title: "Academic Life", src: "/uos/academic-council.jpg" },
  { title: "Learning Spaces", src: "/uos/qec-seminar.jpg" },
  { title: "Student Moments", src: "/uos/convocation.jpg" },
  { title: "University Events", src: "/uos/seminar.jpg" },
  { title: "Seminars & Research", src: "/uos/corona-seminar.jpg" },
  { title: "Campus Life", src: "/uos/hero-2.jpg" },
];

export default function GalleryPage() {
  return (
    <InnerPageLayout>
      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="max-w-3xl">
          <p className="eyebrow text-brand">Campus life</p>
          <h1 className="text-h1 mt-3 font-semibold text-charcoal">Media Gallery</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Campus, academic and community moments from the University of Swat.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <figure
              key={image.title}
              className="group overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-4 text-sm font-semibold text-charcoal">
                {image.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
