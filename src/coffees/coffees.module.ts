import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { CoffeesController } from './coffees.controller.js';
import { CoffeesService } from './coffees.service.js';
//import { ConfigModule } from '@nestjs/config';    //Using isConfig module as global module
import { NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggingMiddleware } from '../common/middleware/logging/logging.middleware.js';

@Module({
  imports: [PrismaModule],
  //imports: [PrismaModule, ConfigModule],          //Using isConfig module as global module
  controllers: [CoffeesController],
  providers: [CoffeesService],
  exports: [CoffeesService],
})
export class CoffeesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
