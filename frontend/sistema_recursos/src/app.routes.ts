import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CompaniesComponent } from './components/companies/companies.component';
import { CollaboratorsComponent } from './components/collaborators/collaborators.component';
import { GeographyComponent } from './components/geography/geography.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
  { path: 'companies', component: CompaniesComponent, title: 'Companies' },
  { path: 'collaborators', component: CollaboratorsComponent, title: 'Collaborators' },
  { path: 'geography', component: GeographyComponent, title: 'Geography' },
  { path: '**', redirectTo: 'dashboard' }
];
