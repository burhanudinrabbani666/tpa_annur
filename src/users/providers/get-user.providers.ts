import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { EntityNotFoundError, Repository } from 'typeorm';
import { User } from '../users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { customErrorResponse } from '../../common/error/errorResponse';
import { MESSAGE401, MESSAGE500 } from '../../common/error/errorMessage';
import { getReasonPhrase, StatusCodes } from 'http-status-codes';

@Injectable()
export class GetUserProviders {
  constructor(
    /**
     * Inject User Repository
     */
    @InjectRepository(User)
    private readonly userRpository: Repository<User>,
  ) {}
  public async getUser(email: string): Promise<User> {
    try {
      const user = await this.userRpository.findOneOrFail({ where: { email } });
      return user;
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        throw new NotFoundException(customErrorResponse(404, MESSAGE401));
      }

      throw new InternalServerErrorException(
        customErrorResponse(500, MESSAGE500),
      );
    }
  }
}
