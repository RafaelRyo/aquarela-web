import { Routes } from '@angular/router';

import { MainLayoutComponent } from './core/layout/main-layout/main-layout';
import { HomeComponent } from './features/home/home';
import { ServiciosComponent } from './features/servicios/servicios';
import { CitaComponent } from './features/cita/cita';
import { citaGuard } from './core/guards/cita.guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'servicios', component: ServiciosComponent },
      {
        path: 'cita',
        component: CitaComponent,
        canActivate: [citaGuard], // 👈 AQUÍ
      },
    ],
  },
];

