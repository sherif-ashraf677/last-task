import { StudentGrade } from "./student-grade";

export interface iCourseStudents {
  deptId: number;
  courseId: number;
  courseName: string;
  students: StudentGrade[];
}
