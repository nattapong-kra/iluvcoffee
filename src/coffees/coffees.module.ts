import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { CoffeesController } from './coffees.controller.js';
import { CoffeesService } from './coffees.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [CoffeesController],
  providers: [CoffeesService],
  exports: [CoffeesService],
})
export class CoffeesModule {}
