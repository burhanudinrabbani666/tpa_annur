import { z } from 'zod';
import { Gender } from '../users.entity';

export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string().min(3).max(100),
  lastName: z.string().min(3).max(100).optional(),
  dateOfBirth: z.iso.date().min(3).max(100).optional(),
  gender: z.enum(Gender).optional(),
  email: z.email().min(3).max(100),
  password: z
    .string()
    .regex(
      /^((?=.*[A-Za-z])(?=.*\d))(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
      'password must be at least 8 characters long and contain at least one letter, one number, and one special character (@$!%*#?&).',
    )
    .min(3)
    .max(100),
  createdDate: z.iso.datetime(),
  updatedDate: z.iso.datetime(),
});
