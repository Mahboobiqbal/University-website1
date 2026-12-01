"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { facultyInitials, type FacultyDirectoryEntry } from "@/data/faculties";

interface FacultyDirectoryProps {
  members: FacultyDirectoryEntry[];
}

const FACULTY_SHORT_LABELS: Record<string, string> = {
  "Religious, Languages, Humanities & Legal Studies": "Humanities & Law",
  "Physical, Numerical & Computational Sciences": "Physical Sciences",
  "Management, Art & Social Sciences": "Social Sciences",
  "Biological & Chemical Sciences": "Life Sciences",
  "Faculty of Allied Health Sciences": "Allied Health",
  "Hunerkada (Centre of Excellence for Art & Culture)": "Hunerkada",
};

export function FacultyDirectory({ members }: FacultyDirectoryProps) {
  const [query, setQuery] = React.useState("");
  const [facultyFilter, setFacultyFilter] = React.useState("all");

  const facultyNames = React.useMemo(
    () => Array.from(new Set(members.map((member) => member.faculty))).filter(Boolean),
    [members]
  );

  const filteredMembers = React.useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return members.filter((member) => {
      const matchesFaculty = facultyFilter === "all" || member.faculty === facultyFilter;
      if (!matchesFaculty) return false;
      if (!searchTerm) return true;
      return (
        member.name.toLowerCase().includes(searchTerm) ||
        member.title.toLowerCase().includes(searchTerm) ||
        member.department.toLowerCase().includes(searchTerm)
      );
    });
  }, [members, query, facultyFilter]);

  return (
    <section aria-labelledby="faculty-directory-heading" className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Teaching staff
          </p>
          <h2
            id="faculty-directory-heading"
            className="text-2xl font-light text-charcoal sm:text-3xl"
          >
            Faculty directory
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Every teacher listed in the department rosters, with their department and academic
            title. Open a profile for qualifications, research and publications.
          </p>
        </div>
        <p className="text-sm text-gray-500" aria-live="polite">
          {filteredMembers.length} of {members.length} staff
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative flex w-full max-w-sm items-center">
          <span className="sr-only">Search faculty by name, title or department</span>
          <Search
            aria-hidden="true"
            size={16}
            className="pointer-events-none absolute left-3 text-gray-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, title or department"
            className="w-full border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm text-charcoal placeholder:text-gray-400 focus:border-brand focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by faculty">
          <button
            type="button"
            onClick={() => setFacultyFilter("all")}
            aria-pressed={facultyFilter === "all"}
            className={
              facultyFilter === "all"
                ? "border border-brand bg-brand px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-white"
                : "border border-gray-300 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-gray-600 hover:border-brand hover:text-brand"
            }
          >
            All
          </button>
          {facultyNames.map((facultyName) => (
            <button
              key={facultyName}
              type="button"
              onClick={() => setFacultyFilter(facultyName)}
              aria-pressed={facultyFilter === facultyName}
              className={
                facultyFilter === facultyName
                  ? "border border-brand bg-brand px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-white"
                  : "border border-gray-300 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-gray-600 hover:border-brand hover:text-brand"
              }
            >
              {FACULTY_SHORT_LABELS[facultyName] ?? facultyName}
            </button>
          ))}
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <p className="mt-8 border border-gray-200 bg-[#f7f8f6] px-5 py-8 text-center text-sm text-gray-600">
          No faculty members match “{query}”. Try a different name or clear the filters.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredMembers.map((member) => (
            <li key={member.id}>
              <Link
                href={`/faculty/${member.departmentId}/${member.slug}`}
                className="group flex h-full flex-col border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_28px_rgba(35,54,35,0.1)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#233623]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 font-heading text-xl font-semibold text-white/75">
                        {facultyInitials(member.name)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-medium leading-snug text-charcoal group-hover:text-brand">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">{member.title}</p>
                  <p className="mt-auto flex items-start justify-between gap-2 pt-3 text-[11px] uppercase tracking-[0.1em] text-gray-500">
                    <span className="line-clamp-2">{member.department}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
