import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, FileText, ArrowLeft, Wallet, Info } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { CstDepartmentPage } from "@/components/departments/cst-department-page";
import { DEPARTMENTS, getDepartmentById, slugifyFacultyName, slugifyProgramName } from "@/data/departments";
import { facultyInitials } from "@/data/faculties";
import { getDepartmentFees, formatFee } from "@/data/department-fees";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEPARTMENTS.map((dept) => ({ slug: dept.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const dept = getDepartmentById(slug);
  return {
    title: dept ? `${dept.name} | University of Swat` : "Department | University of Swat",
    description: dept?.description.slice(0, 155) || "Department at University of Swat.",
  };
}

export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const dept = getDepartmentById(slug);
  if (!dept) notFound();

  const fees = getDepartmentFees(dept.id, dept.programs);

  return (
    <InnerPageLayout>
      {dept.id === "computer-software-technology" ? (
        <CstDepartmentPage dept={dept} fees={fees} />
      ) : (
        <section className="bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 text-sm text-brand hover:text-charcoal transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> All Departments
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="relative w-full h-64 md:h-80 rounded-none border border-[#e7e5df] overflow-hidden mb-8">
                <Image
                  src={dept.image}
                  alt={dept.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              <p className="text-xs font-medium text-brand uppercase tracking-wider mb-3">{dept.faculty}</p>
              <h1 className="text-3xl md:text-5xl font-light text-charcoal mb-6 text-balance">
                {dept.name}
              </h1>

              <section className="mb-10">
                <h2 className="text-xl font-semibold text-charcoal mb-3 top-line">Introduction</h2>
                <p className="text-gray-600 font-light leading-relaxed whitespace-pre-line">
                  {dept.description}
                </p>
              </section>

              {(dept.vision || dept.mission) && (
                <section className="mb-10 grid gap-4 md:grid-cols-2">
                  {dept.vision && (
                    <div className="bg-[#233623] p-6 text-white shadow-[0_12px_30px_rgba(35,54,35,.12)]">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9d2bd]">Vision</p>
                      <p className="mt-3 leading-7 text-white/85">{dept.vision}</p>
                    </div>
                  )}
                  {dept.mission && (
                    <div className="border border-[#dce4dc] bg-[#eef3ee] p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Mission</p>
                      <p className="mt-3 leading-7 text-gray-700">{dept.mission}</p>
                    </div>
                  )}
                </section>
              )}

              {dept.programs.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Degree Programs</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {dept.programs.map((p) => (
                      <Link
                        key={p.name}
                        href={`/programs/${slugifyProgramName(p.name)}`}
                        className="group flex items-center justify-between gap-3 p-4 rounded-none border border-[#e7e5df] hover:border-brand hover:bg-[#fafaf8] transition-all"
                      >
                        <div>
                          <span className="text-sm font-medium text-charcoal group-hover:text-brand transition-colors">
                            {p.name}
                          </span>
                          <span className="block text-xs text-brand font-normal mt-0.5 opacity-80 group-hover:opacity-100">
                            About Program &rarr;
                          </span>
                        </div>
                        <span className="text-xs text-brand font-medium shrink-0 bg-brand/5 px-2.5 py-1 rounded-none border border-brand/20">
                          {p.level}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {fees.programs.length > 0 && (
                <section id="fee-structure" className="mb-10 scroll-mt-32">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Fee Structure</h2>
                  <div className="rounded-none border border-[#e7e5df] border-t-2 border-t-[#74201e] bg-[#fafaf8] overflow-hidden">
                    <div className="flex items-start gap-3 px-4 py-4 border-b border-[#e7e5df] bg-white sm:px-5">
                      <Wallet className="w-4 h-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-charcoal">
                          Tuition &amp; dues for {dept.name.replace(/^Department of |^Faculty of /, "")}
                        </p>
                        <p className="mt-1 flex items-start gap-1.5 text-xs text-gray-500 leading-relaxed">
                          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          {fees.note}
                        </p>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-white text-xs uppercase tracking-wide text-gray-600">
                          <tr>
                            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Program</th>
                            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Level</th>
                            <th scope="col" className="px-4 py-3 font-semibold text-right sm:px-5">Admission Fee</th>
                            <th scope="col" className="px-4 py-3 font-semibold text-right sm:px-5">Per Semester</th>
                            <th scope="col" className="px-4 py-3 font-semibold text-right sm:px-5">Annual Fee</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e7e5df] bg-white">
                          {fees.programs.map((fee) => (
                            <tr key={`${fee.program}-${fee.level}`} className="hover:bg-[#fafaf8] transition-colors">
                              <td className="px-4 py-3.5 text-charcoal font-medium sm:px-5">
                                {fee.program}
                              </td>
                              <td className="px-4 py-3.5 sm:px-5">
                                <span className="inline-block border border-brand/20 bg-brand/5 px-2 py-0.5 text-xs text-brand">
                                  {fee.level}
                                </span>
                              </td>
                              <td className="px-4 py-3.5 text-right text-gray-600 whitespace-nowrap sm:px-5">
                                {formatFee(fee.admissionFee)}
                              </td>
                              <td className="px-4 py-3.5 text-right text-gray-600 whitespace-nowrap sm:px-5">
                                {formatFee(fee.perSemesterFee)}
                              </td>
                              <td className="px-4 py-3.5 text-right font-semibold text-charcoal whitespace-nowrap sm:px-5">
                                {formatFee(fee.annualFee)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e5df] bg-white px-4 py-4 sm:px-5">
                      <p className="text-xs text-gray-500 max-w-md leading-relaxed">
                        One-time admission fee is payable at enrolment. Semester dues are charged twice a year.
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs font-medium">
                        <a
                          href="https://uswat.edu.pk/fee-structure/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-brand hover:text-brand-hover"
                        >
                          Official fee page <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href="mailto:admissions@uswat.edu.pk"
                          className="inline-flex items-center gap-1.5 text-brand hover:text-brand-hover"
                        >
                          Ask Admissions
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {dept.curriculum.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Curriculum</h2>
                  <div className="space-y-2">
                    {dept.curriculum.map((c) => (
                      <a
                        key={c.url}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-none border border-[#e7e5df] hover:border-brand hover:bg-[#fafaf8] transition-colors group"
                      >
                        <FileText className="w-4 h-4 text-brand shrink-0" />
                        <span className="text-sm text-charcoal flex-1">{c.title}</span>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-brand" />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {dept.facultyMembers.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Faculty Members</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dept.facultyMembers.map((member) => (
                      <div
                        key={member.name}
                        className="group flex items-center gap-4 p-4 rounded-none border border-[#e7e5df] transition-all hover:border-brand hover:shadow-xs bg-white"
                      >
                        {member.image ? (
                          <div className="relative w-16 h-16 shrink-0 rounded-none border border-gray-200 overflow-hidden bg-gray-100">
                            <Image
                              src={member.image}
                              alt={member.name}
                              fill
                              unoptimized={Boolean(member.image?.includes("uswat.edu.pk"))}
                              referrerPolicy="no-referrer"
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-gray-200 bg-[#233623] font-heading text-lg font-semibold text-white/75">
                            {facultyInitials(member.name)}
                          </div>
                        )}
                        <Link
                          href={`/faculty/${dept.id}/${slugifyFacultyName(member.name)}`}
                          className="min-w-0 flex-1"
                        >
                          <h3 className="text-sm font-medium text-charcoal group-hover:text-brand">{member.name}</h3>
                          <p className="text-xs text-gray-500 mt-0.5">{member.title}</p>
                        </Link>
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="hidden text-xs text-brand hover:underline sm:block"
                            aria-label={`Email ${member.name}`}
                          >
                            Email
                          </a>
                        )}
                        <Link
                          href={`/faculty/${dept.id}/${slugifyFacultyName(member.name)}`}
                          aria-label={`View ${member.name} profile`}
                        >
                          <ArrowUpRight className="ml-auto w-4 h-4 shrink-0 text-gray-300 group-hover:text-brand" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {dept.objective && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-3 top-line">Objective</h2>
                  <p className="text-gray-600 font-light leading-relaxed">{dept.objective}</p>
                </section>
              )}

              {dept.achievements && dept.achievements.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Achievements</h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {dept.achievements.map((item) => (
                      <li key={item} className="border-l-2 border-brand bg-[#fafaf8] px-4 py-3 text-sm leading-relaxed text-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {dept.labs && dept.labs.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Labs &amp; Facilities</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {dept.labs.map((lab) => (
                      <article key={lab.name} className="border border-[#e7e5df] bg-white">
                        <div className="relative h-40 overflow-hidden bg-gray-100">
                          <Image src={lab.image} alt={lab.name} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                        </div>
                        <div className="p-4">
                          <h3 className="font-medium text-charcoal">{lab.name}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-gray-600">{lab.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {dept.careerPaths && dept.careerPaths.length > 0 && (
                <section className="mb-10">
                  <h2 className="text-xl font-semibold text-charcoal mb-4 top-line">Career Pathways</h2>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {dept.careerPaths.map((path) => (
                      <li key={path} className="border border-[#e7e5df] px-4 py-3 text-sm text-gray-700">{path}</li>
                    ))}
                  </ul>
                  {dept.admissionNotes && dept.admissionNotes.length > 0 && (
                    <div className="mt-5 border-l-2 border-brand bg-[#fafaf8] px-4 py-4">
                      <h3 className="font-medium text-charcoal">Admission Notes</h3>
                      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-gray-600">
                        {dept.admissionNotes.map((note) => <li key={note}>{note}</li>)}
                      </ul>
                    </div>
                  )}
                </section>
              )}
            </div>

            <aside className="lg:col-span-1">
              <div className="rounded-none border border-[#e7e5df] border-t-2 border-t-[#74201e] bg-[#fafaf8] p-6 lg:sticky lg:top-28 shadow-xs">
                <h2 className="text-lg font-semibold text-charcoal mb-5">Contact Information</h2>
                {dept.contact.office && (
                  <div className="flex gap-3 mb-4">
                    <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600 font-light">{dept.contact.office}</p>
                  </div>
                )}
                {dept.contact.email && (
                  <div className="flex gap-3 mb-4">
                    <Mail className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <a
                      href={`mailto:${dept.contact.email}`}
                      className="text-sm text-brand hover:underline break-all"
                    >
                      {dept.contact.email}
                    </a>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>
      )}
    </InnerPageLayout>
  );
}
