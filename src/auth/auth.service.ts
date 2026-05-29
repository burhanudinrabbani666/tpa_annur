import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { SignUpDto } from './dtos/sign-up.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    /**
     * Inject UserService
     */
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,
  ) {}

  public async signUp(signUpDto: SignUpDto) {
    const user = await this.userService.createUser(signUpDto);
  }
}
