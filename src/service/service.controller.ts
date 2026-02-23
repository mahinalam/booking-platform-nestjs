import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ServiceService } from './service.service';
import type { CreateServiceDto } from './dto/service-dto';
import { Service } from '@prisma/client';

@Controller('service')
export class ServiceController {
  constructor(private readonly servicesService: ServiceService) {}

  @Post()
  async createService(@Body() createServiceDto: CreateServiceDto) {
    try {
      const result = await this.servicesService.createService(createServiceDto);

      return {
        message: 'Service created successfully',
        data: result,
      };
    } catch (error) {
      throw new UnauthorizedException();
    }
  }

  @Get()
  async getAllServices() {
    const result = await this.servicesService.getAllServices();
    return {
      message: 'services retrived successfully',
      data: result,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.servicesService.getSingleService(id);
    return {
      message: 'service retrived successfully',
      data: result,
    };
  }
}
