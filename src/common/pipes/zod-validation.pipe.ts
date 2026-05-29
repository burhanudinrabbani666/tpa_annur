import {
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { z } from 'zod';

export class ZodValidationPipe<T> implements PipeTransform {
  constructor(private schema: z.ZodType<T>) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    console.log(metadata);
    const parsedValue = this.schema.safeParse(value);

    if (parsedValue.success) {
      return parsedValue.data;
    }

    const errorMessage = z.flattenError(parsedValue.error).fieldErrors;
    throw new BadRequestException({
      code: 400,
      status: 'BAD REQUEST',
      message: errorMessage,
    });
  }
}
