//import 'dotenv/config';   //using nestjs config module instead
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Type, ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception/http-exception.filter.js';
import { ApiKeyGuard } from './common/guards/api-key/api-key.guard.js';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { WrapResponseInterceptor } from './common/interceptors/wrap-response/wrap-response.interceptor.js';
import { TimeoutInterceptor } from './common/interceptors/timeout/timeout.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Middleware to validate the request body (DTO check)
  app.useGlobalPipes(
    new ValidationPipe({
      // remove the properties that are not in the DTO
      whitelist: true,
      // throw an error if a property that is not in the DTO is sent
      forbidNonWhitelisted: true,
      // transform the request body to the DTO type
      transform: true,
      // enable implicit conversion (string to number, string to boolean, etc.)
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.useGlobalFilters(new HttpExceptionFilter());

  app.useGlobalGuards(
    new ApiKeyGuard(app.get(ConfigService), app.get(Reflector as Type<Reflector>)),
  );

  app.useGlobalInterceptors(new WrapResponseInterceptor(), new TimeoutInterceptor());

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
