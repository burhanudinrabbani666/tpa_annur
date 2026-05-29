import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { BcryptProviders } from './providers/bcrypt.providers';
import { HashingProviders } from './providers/hashing.providers';
import { UsersModule } from '../users/users.module';
import { JwtProvider } from './providers/jwt.provider';
import { ConfigModule } from '@nestjs/config';
import jwtConfig from '../config/jwt.config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtProvider,
    { provide: HashingProviders, useClass: BcryptProviders },
  ],
  imports: [
    forwardRef(() => UsersModule),
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
  ],
  exports: [HashingProviders, AuthService],
})
export class AuthModule {}
