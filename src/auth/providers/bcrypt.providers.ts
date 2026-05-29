import * as bcrypt from 'bcrypt';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HashingProviders } from './hashing.providers';

@Injectable()
export class BcryptProviders implements HashingProviders {
  public async hashPassword(data: string | Buffer): Promise<string> {
    try {
      return await bcrypt.hash(data, await bcrypt.genSalt());
    } catch {
      /**
       * TODO:
       * Internal server error
       */
      throw new InternalServerErrorException();
    }
  }

  public async comparePassword(
    data: string,
    encrypted: string,
  ): Promise<boolean> {
    return await bcrypt.compare(data, encrypted);
  }
}
