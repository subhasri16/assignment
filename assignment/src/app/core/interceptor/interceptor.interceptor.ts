import { HttpInterceptorFn } from '@angular/common/http';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.clone({
    params: req.params.set('apikey', 'aa13e688')
  });
  return next(cloned);
};
