import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { SignUpDto } from './dtos/sign-up.dto';
import { UsersService } from '../users/users.service';
import { JwtProvider } from './providers/jwt.provider';

@Injectable()
export class AuthService {
  constructor(
    /**
     * Inject UserService
     */
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,
    private readonly jwtProvider: JwtProvider,
  ) {}

  public async signUp(signUpDto: SignUpDto) {
    const user = await this.userService.createUser(signUpDto);
    const accessToken = await this.jwtProvider.generateToken(user);
    return {
      accessToken,
    };
  }
}
