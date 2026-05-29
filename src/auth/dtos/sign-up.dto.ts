import { z } from 'zod';
import { UserSchema } from '../../users/schema/user.schema';

export const signUpSchema = UserSchema.omit({
  id: true,
  createdDate: true,
  updatedDate: true,
});

export type SignUpDto = z.infer<typeof signUpSchema>;
