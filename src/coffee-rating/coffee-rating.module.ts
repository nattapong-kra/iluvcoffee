import { Module } from '@nestjs/common';
import { CoffeeRatingService } from './coffee-rating.service.js';

@Module({
  providers: [CoffeeRatingService]
})
export class CoffeeRatingModule {}
