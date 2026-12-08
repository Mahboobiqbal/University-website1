import {
  DepartmentsDirectory,
  type DepartmentTile,
} from "@/components/departments/departments-directory";
import { FACULTIES } from "@/data/faculties";
import { DEPARTMENTS } from "@/data/departments";

export const metadata = {
  title: "Academic Departments | University of Swat",
  description: "Explore academic faculties, departments, and programs at the University of Swat.",
};

export default function DepartmentsPage() {
  const tiles: DepartmentTile[] = FACULTIES.flatMap((faculty) =>
    faculty.departments.map((dept) => {
      const detail = DEPARTMENTS.find((department) => department.id === dept.id);
      return {
        id: dept.id,
        name: dept.name,
        href: dept.href,
        image: detail?.image || "/uos/campus-main.jpg",
        faculty: detail?.faculty || faculty.name,
        programs: detail?.programs.length ?? 0,
        facultyMembers: detail?.facultyMembers.length ?? 0,
        levels: Array.from(new Set(detail?.programs.map((program) => program.level) ?? [])),
      };
    })
  );

  return <DepartmentsDirectory departments={tiles} />;
}
