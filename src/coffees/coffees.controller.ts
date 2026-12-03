import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  Query,
} from '@nestjs/common';
import { CoffeesService } from './coffees.service.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';

@Controller('coffees')
export class CoffeesController {
  constructor(private readonly coffeesService: CoffeesService) {}

  // /coffees
  @Get()
  findAll(@Query() paginationQuery: any) {
    const { limit, offset } = paginationQuery;
    return this.coffeesService.findAll();
  }

  // /coffees/:id
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.coffeesService.findOne(''+id);
  }

  // /coffees
  // @Body = req.body
  @Post()
  create(@Body() createCoffeeDto: CreateCoffeeDto) {
    return this.coffeesService.create(createCoffeeDto);
  }

  // /coffees/:id
  @Patch(':id')
  update(@Param('id') id: number, @Body() updateCoffeeDto: UpdateCoffeeDto) {
    return this.coffeesService.update(''+id, updateCoffeeDto);
  }

  // /coffees/:id
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.coffeesService.remove(''+id);
  }
}
