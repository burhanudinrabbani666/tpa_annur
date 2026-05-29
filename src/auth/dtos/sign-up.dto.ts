import { z } from 'zod';

export const signUpSchema = z.object({
  firstName: z.string().min(3).max(100),
  lastName: z.string().min(3).max(100).optional().nullable(),
  dateOfBirth: z.iso.date().min(3).max(100).optional(),
  gender: z.string().min(3).max(100).optional(),
  email: z.email().min(3).max(100),
  password: z
    .string()
    .regex(
      /^((?=.*[A-Za-z])(?=.*\d))(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
      'password must be at least 8 characters long and contain at least one letter, one number, and one special character (@$!%*#?&).',
    )
    .min(3)
    .max(100),
});

export type SignUpDto = z.infer<typeof signUpSchema>;
