import { Injectable } from '@nestjs/common';
import { SignUpDto } from './dtos/sign-up.dto';

@Injectable()
export class AuthService {
  public signUp(signUpDto: SignUpDto) {
    console.log(signUpDto);
  }
}
