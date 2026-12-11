import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './home/about/about.component';
import { CoursesComponent } from './home/courses/courses.component';
import { CourseDetailComponent } from './home/course-detail/course-detail.component';
import { ExperienceComponent } from './home/experience/experience.component';
import { CertificatesComponent } from './home/certificates/certificates.component';
import { SkillsComponent } from './home/skills/skills.component';
import { ContactComponent } from './home/contact/contact.component';
import { LoginComponent } from './login/login.component';
import { AdminLayoutComponent } from './admin/admin-layout/admin-layout.component';
import { CourseListComponent } from './admin/courses/course-list/course-list.component';
import { AboutPageComponent } from './admin/about/about-page.component';
import { ExperienceListComponent } from './admin/experiences/experience-list/experience-list.component';
import { CertificateListComponent } from './admin/certificates/certificate-list/certificate-list.component';
import { SkillListComponent } from './admin/skills/skill-list/skill-list.component';
import { MessageListComponent } from './admin/messages/message-list/message-list.component';
import { AuditPageComponent } from './admin/audit/audit-page/audit-page.component';
import { TalyWebhooksPageComponent } from './admin/taly-webhooks/taly-webhooks-page/taly-webhooks-page.component';
import { NPlusOnePageComponent } from './admin/n-plus-one/n-plus-one-page/n-plus-one-page.component';
import { SqlInjectionPageComponent } from './admin/sql-injection/sql-injection-page/sql-injection-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: '', component: AboutComponent, title: 'About' },
      { path: 'experience', component: ExperienceComponent, title: 'Experience' },
      { path: 'skills', component: SkillsComponent, title: 'Skills' },
      { path: 'certificates', component: CertificatesComponent, title: 'Certificates' },
      { path: 'courses', component: CoursesComponent, title: 'Courses' },
      { path: 'courses/:id', component: CourseDetailComponent, title: 'Course' },
      { path: 'contact', component: ContactComponent, title: 'Contact' }
    ]
  },
  { path: 'login', component: LoginComponent, title: 'Sign in' },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'about', pathMatch: 'full' },
      { path: 'about', component: AboutPageComponent, title: 'About' },
      { path: 'experience', component: ExperienceListComponent, title: 'Experience' },
      { path: 'skills', component: SkillListComponent, title: 'Skills' },
      { path: 'certificates', component: CertificateListComponent, title: 'Certificates' },
      { path: 'courses', component: CourseListComponent, title: 'Courses' },
      { path: 'messages', component: MessageListComponent, title: 'Messages' },
      { path: 'audit', component: AuditPageComponent, title: 'Audit' },
      { path: 'taly-webhooks', component: TalyWebhooksPageComponent, title: 'Taly Webhooks' },
      { path: 'n-plus-one', component: NPlusOnePageComponent, title: 'N+1 Test' },
      { path: 'sql-injection', component: SqlInjectionPageComponent, title: 'SQL Injection' }
    ]
  }
];
