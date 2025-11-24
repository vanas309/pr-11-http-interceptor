import { HttpRequest, HttpEvent, HttpHandlerFn } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const clonedRequest = req.clone({
    setHeaders: {
      Authorization: 'Bearer MY_TOKEN'
    }
  });
  return next(clonedRequest);
};
