import z from 'zod';
import { signupScema } from '../schemas/signup-schema';

export type SignupDto = z.infer<typeof signupScema>;
