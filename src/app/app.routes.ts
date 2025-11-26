import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { PatientDashboard } from './pages/patient-dashboard/patient-dashboard';

import { CadastroPacienteComponent } from './pages/cadastro-paciente/cadastro-paciente';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: LoginComponent },
  { path: 'area-medico', component: AdminDashboardComponent },
  { path: 'minha-saude', component: PatientDashboard }, 
  { path: 'novo-paciente', component: CadastroPacienteComponent },
  { path: 'editar-paciente/:id', component: CadastroPacienteComponent }
];