import { Course } from "./course";

export interface DepartmentCourses {
  deptId: number;
  deptName: string;
  courses: Course[];
}
