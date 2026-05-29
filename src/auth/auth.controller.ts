import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { type SignUpDto, signUpSchema } from './dtos/sign-up.dto';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';

@Controller('auth')
export class AuthController {
  @Post('sign-up')
  @UsePipes(new ZodValidationPipe(signUpSchema))
  public signUp(@Body() signUpDto: SignUpDto) {
    console.log(signUpDto);
  }
}
