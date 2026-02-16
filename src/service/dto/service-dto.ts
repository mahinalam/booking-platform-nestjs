import z from 'zod';
import { createServiceSchema } from '../schemas/service.schema';

export type CreateServiceDto = z.infer<typeof createServiceSchema>;
