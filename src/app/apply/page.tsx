import type { Metadata } from "next";
import { ApplyWorkflowContainer } from "@/components/apply/apply-workflow-container";
import { getAllPrograms } from "@/data/departments";
import { DEGREE_PROGRAMS } from "@/data/apply-workflow";

export const metadata: Metadata = {
  title: "Online Admission Application Portal | University of Swat",
  description:
    "Official centralized admission application service for undergraduate and graduate degree programs at University of Swat. Complete your application, calculate merit, and submit your fee proof.",
};

interface ApplyPageProps {
  searchParams: Promise<{ program?: string }>;
}

function normalizeProgramName(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(/\s+/)
    .filter((word) => word && word !== "in")
    .sort()
    .join(" ");
}

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const { program: programSlug } = await searchParams;
  const program = programSlug
    ? getAllPrograms().find((item) => item.slug === programSlug)
    : undefined;
  const initialProgramId = program
    ? DEGREE_PROGRAMS.find(
        (option) => normalizeProgramName(option.name) === normalizeProgramName(program.name)
      )?.id
    : undefined;

  return (
    <main className="min-h-screen bg-paper">
      <ApplyWorkflowContainer initialProgramId={initialProgramId} />
    </main>
  );
}
