import z from 'zod';

export const createServiceSchema = z.object({
  name: z.string().min(1).trim(),
  description: z.string().optional(),
  pricePerHour: z.float32().positive(),
  category: z.string().min(1).trim(),
  vendorId: z.string().trim(),
});
