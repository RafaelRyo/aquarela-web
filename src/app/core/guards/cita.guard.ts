import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CitaStateService } from '../services/cita-state.service';

export const citaGuard: CanActivateFn = () => {
  const citaState = inject(CitaStateService);
  const router = inject(Router);

  if (!citaState.getServicio()) {
    return router.createUrlTree(['/']);
  }

  return true;
};
