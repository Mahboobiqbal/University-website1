import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { FacultyDirectory } from "@/components/faculty/faculty-directory";
import { DEPARTMENTS, FACULTIES, facultyInitials, getFacultyDirectory } from "@/data/faculties";

export const metadata = {
  title: "Faculties & Departments | University of Swat",
  description:
    "Explore University of Swat faculties, academic departments, their degree programs and the faculty directory.",
};

const facultyMembers = getFacultyDirectory();

export default function FacultiesPage() {
  const departmentCount = FACULTIES.reduce((count, faculty) => count + faculty.departments.length, 0);

  return (
    <InnerPageLayout>
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Academic community
            </p>
            <h1 className="mb-4 text-4xl font-light text-charcoal text-balance md:text-5xl">
              Faculties &amp; Departments
            </h1>
            <p className="leading-relaxed text-gray-600">
              Explore the University of Swat&apos;s academic groups, the teaching departments
              represented in the university directory, and the teachers who staff them.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
          >
            Browse programs <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="mb-10 grid grid-cols-3 border-y border-gray-200 py-5">
          <div>
            <span className="block text-3xl font-light text-green-2">{FACULTIES.length}</span>
            <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
              Academic groups
            </span>
          </div>
          <div>
            <span className="block text-3xl font-light text-green-2">{departmentCount}</span>
            <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
              Directory entries
            </span>
          </div>
          <div>
            <span className="block text-3xl font-light text-green-2">
              {facultyMembers.length}
            </span>
            <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
              Teaching staff
            </span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {FACULTIES.map((faculty, index) => {
            const facultyDepartments = faculty.departments
              .map((department) => DEPARTMENTS.find((entry) => entry.id === department.id))
              .filter((department): department is NonNullable<typeof department> =>
                Boolean(department)
              );
            const portraits = facultyDepartments
              .flatMap((department) => department.facultyMembers)
              .filter((member) => Boolean(member.image))
              .slice(0, 4);
            const memberCount = facultyDepartments.reduce(
              (count, department) => count + department.facultyMembers.length,
              0
            );

            return (
              <article
                key={faculty.id}
                className="flex flex-col border border-gray-200 bg-white transition-all duration-300 hover:border-brand hover:shadow-[0_12px_30px_rgba(35,54,35,0.08)]"
              >
                <div className="flex items-start gap-4 border-b border-gray-100 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#f7f7f5] text-brand">
                    <BookOpen aria-hidden="true" size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                      Academic group {String(index + 1).padStart(2, "0")} · {memberCount} staff
                    </p>
                    <h2 className="mt-1 text-lg font-medium leading-snug text-charcoal">
                      {faculty.name}
                    </h2>
                  </div>
                </div>

                {portraits.length > 0 && (
                  <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
                    <ul className="flex -space-x-3">
                      {portraits.map((member) => (
                        <li key={member.name}>
                          <span className="relative block h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-[#233623]">
                            {member.image ? (
                              <Image
                                src={member.image}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-cover object-top"
                              />
                            ) : (
                              <span className="flex h-full w-full items-center justify-center text-[11px] font-semibold text-white/70">
                                {facultyInitials(member.name)}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {memberCount > portraits.length && (
                      <span className="text-xs font-medium text-gray-500">
                        +{memberCount - portraits.length} more
                      </span>
                    )}
                  </div>
                )}

                <ul className="flex-1 divide-y divide-gray-100 px-5">
                  {faculty.departments.map((department) => (
                    <li key={department.id}>
                      <Link
                        href={department.href}
                        className="group flex items-start justify-between gap-3 py-3 text-sm text-gray-600 transition-colors hover:text-brand"
                      >
                        <span>{department.name}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          className="mt-0.5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/departments"
                  className="border-t border-gray-100 px-5 py-3 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  View all departments
                </Link>
              </article>
            );
          })}
        </div>

        <FacultyDirectory members={facultyMembers} />
      </section>
    </InnerPageLayout>
  );
}
