import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { BcryptProviders } from './providers/bcrypt.providers';
import { HashingProviders } from './providers/hashing.providers';
import { UsersModule } from '../users/users.module';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    { provide: HashingProviders, useClass: BcryptProviders },
  ],
  imports: [forwardRef(() => UsersModule)],
  exports: [HashingProviders],
})
export class AuthModule {}
