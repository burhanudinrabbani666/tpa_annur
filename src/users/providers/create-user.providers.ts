import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { SignUpDto } from '../../auth/dtos/sign-up.dto';
import { HashingProviders } from '../../auth/providers/hashing.providers';

@Injectable()
export class CreateUserProviders {
  constructor(
    /**
     * Inject Hash Provider
     */
    @Inject(forwardRef(() => HashingProviders))
    private readonly hashProvider: HashingProviders,
  ) {}

  public async createUser(signUpDto: SignUpDto) {
    /**
     * 1. Create Hash password --> Need Hash Provider
     * 2. save to database --> Need User Repository
     */
    const hashedPassword = await this.hashProvider.hashPassword(
      signUpDto.password,
    );
  }
}
