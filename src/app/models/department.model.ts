export interface Department {
  deptId: number;
  name: string;
  capacity: number;
  instructorId: number;
  studentCount?: number;
}
