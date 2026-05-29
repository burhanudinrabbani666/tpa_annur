import { forwardRef, Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { AuthModule } from '../auth/auth.module';
import { CreateUserProviders } from './providers/create-user.providers';
import { GetUserProviders } from './providers/get-user.providers';

@Module({
  imports: [TypeOrmModule.forFeature([User]), forwardRef(() => AuthModule)],
  controllers: [UsersController],
  providers: [UsersService, CreateUserProviders, GetUserProviders],
  exports: [UsersService],
})
export class UsersModule {}
