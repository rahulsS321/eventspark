import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const role = localStorage.getItem('es_role');
  if (role === 'admin') return true;
  router.navigate(['/login'], { queryParams: { redirect: state.url } });
  return false;
};
