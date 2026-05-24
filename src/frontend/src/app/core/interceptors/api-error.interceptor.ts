import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const message =
        typeof error.error === 'object' && error.error?.message
          ? String(error.error.message)
          : error.status === 0
            ? 'Не удалось подключиться к серверу. Запустите API.'
            : `Ошибка запроса (${error.status})`;

      return throwError(() => new Error(message));
    }),
  );
