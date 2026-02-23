import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Service } from '@prisma/client';
import { PrismaService } from '../../src/prisma/prisma.service';
import type { CreateServiceDto } from './dto/service-dto';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  async createService(createServiceDto: CreateServiceDto): Promise<Service> {
    return this.prisma.service.create({ data: createServiceDto });
  }

  async getAllServices(): Promise<Service[]> {
    throw new UnauthorizedException('jhdj');
    return this.prisma.service.findMany();
  }

  async getSingleService(id: string): Promise<Service | null> {
    const result = await this.prisma.service.findUnique({ where: { id } });
    console.log('result', result);
    if (!result) {
      throw new NotFoundException('Service not found');
    }

    return result;
  }
}
