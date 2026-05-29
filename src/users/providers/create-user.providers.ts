import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
  RequestTimeoutException,
} from '@nestjs/common';
import { SignUpDto } from '../../auth/dtos/sign-up.dto';
import { HashingProviders } from '../../auth/providers/hashing.providers';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { customErrorResponse } from '../../common/error/errorResponse';
import { MESSAGE408, MESSAGE500 } from '../../common/error/errorMessage';

@Injectable()
export class CreateUserProviders {
  constructor(
    /**
     * Inject Hash Provider
     */
    @Inject(forwardRef(() => HashingProviders))
    private readonly hashProvider: HashingProviders,

    /**
     * Inject UserRpository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  public async createUser(signUpDto: SignUpDto): Promise<User> {
    try {
      const hashedPassword = await this.hashProvider.hashPassword(
        signUpDto.password,
      );
      signUpDto.password = hashedPassword;
      const newUser = this.userRepository.create(signUpDto);
      return await this.userRepository.save(newUser);
    } catch (error) {
      /**
       * TypeOrm have bad error handling
       */
      if (
        error instanceof QueryFailedError &&
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        (error as any).code === '23505'
      ) {
        throw new ConflictException(
          customErrorResponse(409, 'Email already used'),
        );
      }

      if (
        error instanceof QueryFailedError &&
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        (error as any).code === '57014'
      ) {
        throw new RequestTimeoutException(customErrorResponse(408, MESSAGE408));
      }

      throw new InternalServerErrorException(
        customErrorResponse(500, MESSAGE500),
      );
    }
  }
}
