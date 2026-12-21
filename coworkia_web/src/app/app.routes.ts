import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SpaceComponent } from './pages/space/space.component';
import { ReservationComponent } from './pages/reservation/reservation.component';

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
];
