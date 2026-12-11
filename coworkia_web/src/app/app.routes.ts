import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SpaceComponent } from './pages/space/space.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'spaces',
    component: SpaceComponent,
  },
];
