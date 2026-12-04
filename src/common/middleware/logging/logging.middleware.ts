import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    console.time('Request-Response Time');
    console.log('Middleware executed');
    res.on('finish', () => {
      console.timeEnd('Request-Response Time');
    });
    next();
  }
}
