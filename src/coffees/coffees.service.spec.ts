import { Test, TestingModule } from '@nestjs/testing';
import { CoffeesService } from './coffees.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { Mock } from 'vitest';
import { NotFoundException } from '@nestjs/common';

type MockPrisms = {
  coffee: {
    findMany: Mock;
    findUnique: Mock;
    create: Mock;
  };
};

const createMockPrisma = (): MockPrisms => ({
  coffee: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
  },
});

describe('CoffeesService', () => {
  let service: CoffeesService;
  let prisma: MockPrisms;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      // Note : below code is for real test
      // providers: [CoffeesService , PrismaService , ConfigService],

      // Note : below code is for mock test
      providers: [
        CoffeesService,
        { provide: PrismaService, useValue: createMockPrisma() },
        ConfigService,
      ],
    }).compile();

    service = module.get<CoffeesService>(CoffeesService);
    prisma = module.get<MockPrisms>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findOne', () => {

    // Case 1 : When coffee with ID exists
    describe('when coffee with ID exists', () => {
      it('should return the coffee object', async () => {
        const coffeeId = '1';
        const expectedCoffee = {};

        prisma.coffee.findUnique.mockReturnValue(expectedCoffee);
        const coffee = await service.findOne(coffeeId);
        expect(coffee).toEqual(expectedCoffee);
      });
    });

    // Case 2 : When coffee with ID does not exist
    describe('otherwise', () => {
      it('should throw the "NotFoundException"', async () => {
        const coffeeId = '1';
        prisma.coffee.findUnique.mockReturnValue(null); // Prisma คืน null เมื่อไม่พบ

        try {
          await service.findOne(coffeeId);
          expect(false).toBeTruthy(); // ต้องไม่มาถึงบรรทัดนี้
        } catch (err) {
          expect(err).toBeInstanceOf(NotFoundException);
          expect((err as Error).message).toEqual(
            `Coffee #${coffeeId} not found`,
          ); // strict: err เป็น unknown
        }
      });
    });
  });
});
