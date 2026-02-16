import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login-dto';
import { SignupDto } from './dto/signup-dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async signup(payload: SignupDto) {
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

  async login(payload: LoginDto): Promise<{ access_token: string }> {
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

    const jwtPayload = { email: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(jwtPayload),
    };
  }
}
