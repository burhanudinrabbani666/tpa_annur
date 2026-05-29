import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Request,
  UseGuards,
  UsePipes,
} from '@nestjs/common';

import { type SignUpDto, signUpSchema } from './dtos/sign-up.dto';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';
import { type SignInDto, signInSchema } from './dtos/sign-in.dto';
import { type Request as RequestExpress } from 'express';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(signUpSchema))
  public signUp(@Body() signUpDto: SignUpDto) {
    return this.authService.signUp(signUpDto);
  }

  @Post('sign-in')
  @HttpCode(200)
  @UsePipes(new ZodValidationPipe(signInSchema))
  public signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  public whoami(@Request() req: RequestExpress) {
    const { userJwt } = req;
    return this.authService.whoami(userJwt);
  }
}
