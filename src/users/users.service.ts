import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { SignUpDto } from '../auth/dtos/sign-up.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserProviders } from './providers/create-user.providers';
import { GetUserProviders } from './providers/get-user.providers';

@Injectable()
export class UsersService {
  constructor(
    /**
     * Inject User Repository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    /**
     * Inject createUserProviders
     */
    private readonly createUserProviders: CreateUserProviders,

    /**
     * Inject getUserByEmailProviders
     */
    private readonly getUserByEmailProviders: GetUserProviders,
  ) {}

  public createUser(SignUpDto: SignUpDto) {
    return this.createUserProviders.createUser(SignUpDto);
  }

  public async getUserByEmail(email: string): Promise<User> {
    return await this.getUserByEmailProviders.getUser(email);
  }
}
