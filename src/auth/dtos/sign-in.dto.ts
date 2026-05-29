import { z } from 'zod';
import { signUpSchema } from './sign-up.dto';

export const signInSchema = signUpSchema.pick({
  email: true,
  password: true,
});

export type SignInDto = z.infer<typeof signInSchema>;
