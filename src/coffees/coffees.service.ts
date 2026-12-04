import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CoffeesService {
  // Obsolete temporary database
  // private coffees: Coffee[] = [
  //   {
  //     id: 1,
  //     name: 'Shipwreck Roast',
  //     brand: 'Buddy Brew',
  //     flavors: ['chocolate', 'vanilla'],
  //   },
  // ];

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {
      console.log(this.configService.get('DATABASE_URL'),'database url');
  }

  findAll(paginationQuery: PaginationQueryDto) {
    const { limit, offset } = paginationQuery;
    return this.prisma.coffee.findMany({
      // include to get flavors data
      include: {
        flavors: true,
      },
      orderBy: {
        id: 'asc',
      },
      skip: offset,
      take: limit,
    });
  }

  async findOne(id: string) {
    const coffee = await this.prisma.coffee.findUnique({
      where: { id: +id },
      include: {
        flavors: true,
      },
    });
    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }
    return coffee;
  }

  create(createCoffeeDto: CreateCoffeeDto) {
    const { flavors, ...coffee } = createCoffeeDto;
    return this.prisma.coffee.create({
      data: {
        ...coffee,
        flavors: {
          connectOrCreate: this.connectOrCreateFlavors(flavors),
        },
      },
      // include to get flavors data to response data
      // if not include, the flavors data will be null (see on response data)
      include: { flavors: true },
    });
  }

  async update(id: string, updateCoffeeDto: UpdateCoffeeDto) {
    const coffeeId = +id;
    await this.findOne(id); // ให้ id ที่ไม่มีจริงได้ 404 แบบเดียวกัน
    const { flavors, ...coffee } = updateCoffeeDto;

    return this.prisma.$transaction(async (tx) => {
      if (flavors) {
        await tx.coffee.update({
          where: { id: coffeeId },
          // set to empty array to remove all flavors
          data: { flavors: { set: [] } },
        });
      }

      return tx.coffee.update({
        where: { id: coffeeId },
        data: {
          ...coffee,
          ...(flavors && {
            flavors: {
              connectOrCreate: this.connectOrCreateFlavors(flavors),
            },
          }),
        },
        include: { flavors: true },
      });
    });
  }

  private connectOrCreateFlavors(name: string[]) {
    return name.map((name) => ({
      where: { name },
      create: { name },
    }));
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.coffee.delete({ where: { id: +id } });
  }

  async recommendCoffee(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const coffee = await tx.coffee.update({
        where: { id: +id },
        data: { recommendation: { increment: 1 } },
      });

      await tx.event.create({
        data: {
          type: 'coffee',
          name: 'recommend_coffee',
          payload: { coffeeId: coffee.id },
        },
      });

      return coffee;
    });
  }
}
