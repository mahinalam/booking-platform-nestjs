import { Role } from 'generated/prisma/enums';

export class CreateUserDto {
  name: string;
  email: string;
  password: string;
  role?: Role;
}
