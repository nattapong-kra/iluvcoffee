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
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { SetMetadata } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

// Custom decorator to make a route public
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

@Controller('coffees')
export class CoffeesController {
  constructor(private readonly coffeesService: CoffeesService) {}

  // /coffees
  @Get()
  @Public()
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    //const { limit, offset } = paginationQuery;
    return this.coffeesService.findAll(paginationQuery);
  }

  // /coffees/:id
  @Get(':id')
  @Public()
  findOne(@Param('id') id: number) {
    return this.coffeesService.findOne(''+id);
  }

  // /coffees
  // @Body = req.body
  @ApiOperation({ summary: 'Create a coffee' })
  @ApiResponse({ status: 201, description: 'The coffee has been successfully created.' })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @Post()
  create(@Body() createCoffeeDto: CreateCoffeeDto) {
    return this.coffeesService.create(createCoffeeDto);
  }

  // /coffees/:id/recommend
  @Post(':id/recommend')
  recommendCoffee(@Param('id') id: number) {
    return this.coffeesService.recommendCoffee(''+id);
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
