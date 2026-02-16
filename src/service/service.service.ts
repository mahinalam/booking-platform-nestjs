import { Injectable, Post } from '@nestjs/common';
import { Service } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import type { CreateServiceDto } from './dto/service-dto';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  async createService(createServiceDto: CreateServiceDto): Promise<Service> {
    return this.prisma.service.create({ data: createServiceDto });
  }
}
