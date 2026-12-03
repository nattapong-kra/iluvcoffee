import { Controller, Get, Param, Post, Body , Patch , Delete } from '@nestjs/common';

@Controller('coffees')
export class CoffeesController {
  // /coffees
  @Get()
  findAll() {
    return 'coffees';
  }

  // /coffees/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return `coffee ${id}`;
  }

  // /coffees
  // @Body = req.body
  @Post()
  create(@Body() body: any) {
    return body;
  }

  // /coffees/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return `update coffee ${id} with ${JSON.stringify(body)}`;
  }

  // /coffees/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return `remove coffee ${id}`;
  }
}
