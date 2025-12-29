import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user-dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login-dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(payload: CreateUserDto) {
    // check is user exists
    const user = await this.prisma.user.findUnique({
      where: { email: payload.email },
    });

    // if yes throw error
    if (user) {
      throw new ConflictException('User already exists!');
    }

    const hash = await bcrypt.hash(
      payload.password,
      Number(process.env.SALT_ROUNDS) || 12,
    );

    const updatedUser = { ...payload, password: hash };

    return await this.prisma.user.create({
      data: updatedUser,
    });
  }

  async login(payload: LoginDto) {
    // check is user exists
    const user = await this.prisma.user.findUnique({
      where: { email: payload.email },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await bcrypt.compare(payload.password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Crdentials not correct!');
    }

    const { password, ...safeUser } = user;
    return safeUser;
  }
}
