import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashingProviders {
  abstract hashPassword(data: string): Promise<string>;
}
