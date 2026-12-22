import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SpaceComponent } from './pages/space/space.component';
import { ReservationComponent } from './pages/reservation/reservation.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'spaces',
    component: SpaceComponent,
  },
  {
    path: 'reservation',
    component: ReservationComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
];
