import { Course } from "./course";

export interface ManageDepartmentCourses {
  deptId: number;
  deptName: string;

  coursesInDepartment: Course[];

  coursesNotInDepartment: Course[];
}
