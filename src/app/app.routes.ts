import { Routes } from '@angular/router';
import { StudentList } from './pages/students/student-list/student-list';
import { StudentAdd } from './pages/students/student-add/student-add';
import { StudentEdit } from './pages/students/student-edit/student-edit';
import { StudentDetails } from './pages/students/student-details/student-details';
import { DepartmentList } from './pages/departments/department-list/department-list';
import { DepartmentAdd } from './pages/departments/department-add/department-add';
import { DepartmentEdit } from './pages/departments/department-edit/department-edit';
import { DepartmentDetails } from './pages/departments/department-details/department-details';
import { Notfound } from './shared/notfound/notfound';
import { Productlist } from './pages/product/productlist/productlist';
import { Contactus } from './pages/contactus/contactus';
import { authGuard } from './guards/auth-guard';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';
import { DepartmentShowCourses } from './pages/departments/department-show-courses/department-show-courses';
import { DepartmentManageCourses } from './pages/departments/department-manage-courses/department-manage-courses';
import { CourseStudents } from './pages/departments/course-students/course-students';

export const routes: Routes = [
  // {
  //   path: '',
  //   redirectTo: 'students',
  //   pathMatch: 'full',
  // },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'students',
    component: StudentList,
  },
  {
    path: 'students/add',
    component: StudentAdd,
  },
  {
    path: 'students/edit/:id',
    component: StudentEdit,
  },
  {
    path: 'students/details/:id',
    component: StudentDetails,
  },
  {
    path: 'departments',
    component: DepartmentList,
  },
  {
    path: 'departments/add',
    component: DepartmentAdd,
  },
  {
    path: 'departments/edit/:id',
    component: DepartmentEdit,
  },
  {
    path: 'departments/details/:id',
    component: DepartmentDetails,
  },
  {
    path: 'products',
    component: Productlist,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'contactus',
    component: Contactus,
    canActivate: [authGuard],
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'departments/:id/courses',
    component: DepartmentShowCourses
  },
  {
    path: 'departments/:id/manage-courses',
    component: DepartmentManageCourses
  },
  {
    path: 'departments/:deptId/courses/:courseId/students',
    component: CourseStudents
  },
  {
    path: '**',
    component: Notfound,
  },
];
