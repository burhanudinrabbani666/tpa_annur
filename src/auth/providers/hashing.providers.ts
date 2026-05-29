import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashingProviders {
  abstract hashPassword(data: string): Promise<string>;
  abstract comparePassword(data: string, encrypted: string): Promise<boolean>;
}
