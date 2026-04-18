import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { LoggerService } from '../services/logger.service';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const startTime = Date.now();

    this.logger.log(
      `Incoming ${method} ${url}`,
      `${context.getClass().name}.${context.getHandler().name}`
    );

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        this.logger.log(
          `Success ${method} ${url} - ${duration}ms`,
          `${context.getClass().name}.${context.getHandler().name}`
        );
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;
        this.logger.error(
          `Error ${method} ${url} - ${duration}ms: ${error.message}`,
          error.stack,
          `${context.getClass().name}.${context.getHandler().name}`
        );
        return throwError(() => error);
      })
    );
  }
}