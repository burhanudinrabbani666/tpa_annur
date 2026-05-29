import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { SignUpDto } from '../auth/dtos/sign-up.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    /**
     * Inject User Repository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  public createUser(SignUpDto: SignUpDto) {
    /**
     * 1. Create Hash password
     * 2. save to database
     * 3. return JWT
     */
  }
}
