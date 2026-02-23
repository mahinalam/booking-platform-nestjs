// import {
//   CallHandler,
//   ExecutionContext,
//   Injectable,
//   NestInterceptor,
// } from '@nestjs/common';
// import { map, Observable } from 'rxjs';

// @Injectable()
// export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     return next.handle().pipe(
//       map((data) => ({
//         success: true,
//         statusCode: context.switchToHttp().getResponse().statusCode,
//         message: data?.message || 'Request successful',
//         data: data?.data ?? data,
//       })),
//     );
//   }
// }

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();

    return next.handle().pipe(
      map((data) => {
        console.log('from interceptor', data);
        return {
          success: true,
          statusCode: response.statusCode,
          message: data?.message || 'Request successful',
          data: data?.data ?? data,
        };
      }),
    );
  }
}
