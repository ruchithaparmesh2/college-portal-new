import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutCollegeComponent } from './pages/about-college/about-college.component';
import { VisionMissionComponent } from './pages/vision-mission/vision-mission.component';
import { PrincipalsDeskComponent } from './pages/principals-desk/principals-desk.component';
import { PreviousPrincipalsComponent } from './pages/previous-principals/previous-principals.component';
import { AdmissionsComponent } from './pages/admissions/admissions.component';
import { DepartmentsCoursesComponent } from './pages/departments-courses/departments-courses.component';
import { RulesRegulationsComponent } from './pages/rules-regulations/rules-regulations.component';
import { FacultyComponent } from './pages/faculty/faculty.component';
import { OurFacultyComponent } from './pages/our-faculty/our-faculty.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about-college', component: AboutCollegeComponent },
  { path: 'vision-mission', component: VisionMissionComponent },
  { path: 'principals-desk', component: PrincipalsDeskComponent },
  { path: 'previous-principals', component: PreviousPrincipalsComponent },
  { path: 'admissions', component: AdmissionsComponent },
  { path: 'departments-courses', component: DepartmentsCoursesComponent },
  { path: 'rules-regulations', component: RulesRegulationsComponent },
  { path: 'faculty', component: FacultyComponent },
  { path: 'our-faculty', component: OurFacultyComponent },
  { path: '**', redirectTo: '' },
];
