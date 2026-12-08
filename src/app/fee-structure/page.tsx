import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { FeeStructureDirectory } from "@/components/admissions/fee-structure-directory";
import { DEPARTMENTS } from "@/data/departments";
import { getDepartmentFees, formatFee } from "@/data/department-fees";

export const metadata = {
  title: "Fee Structure | University of Swat",
  description:
    "Indicative fee structure for undergraduate, MS/MPhil and PhD programs at the University of Swat. Confirm current challans with the Directorate of Admissions.",
};

export default function FeeStructurePage() {
  const rows = DEPARTMENTS.flatMap((department) => {
    const fees = getDepartmentFees(department.id, department.programs);
    return fees.programs.map((fee) => ({
      key: `${department.id}-${fee.program}`,
      departmentId: department.id,
      departmentName: department.name.replace(/^Department of\s+/i, ""),
      program: fee.program,
      level: fee.level,
      admissionFee: formatFee(fee.admissionFee),
      perSemesterFee: formatFee(fee.perSemesterFee),
      annualFee: formatFee(fee.annualFee),
      href: `/department/${department.id}#fee-structure`,
    }));
  });

  return (
    <InnerPageLayout>
      <FeeStructureDirectory rows={rows} />
    </InnerPageLayout>
  );
}
