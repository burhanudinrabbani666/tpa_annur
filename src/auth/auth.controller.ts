import { Body, Controller, HttpCode, Post, UsePipes } from '@nestjs/common';
import { type SignUpDto, signUpSchema } from './dtos/sign-up.dto';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(signUpSchema))
  public signUp(@Body() signUpDto: SignUpDto) {
    return this.authService.signUp(signUpDto);
  }
}
