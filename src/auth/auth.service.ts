import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SignUpDto } from './dtos/sign-up.dto';
import { UsersService } from '../users/users.service';
import { JwtProvider } from './providers/jwt.provider';
import { SignInDto } from './dtos/sign-in.dto';
import { HashingProviders } from './providers/hashing.providers';
import { customErrorResponse } from '../common/error/errorResponse';
import { MESSAGE401 } from '../common/error/errorMessage';
import { User } from '../users/users.entity';
import { JwtPayloadInterface } from './interface/jwt.interface';
import { getReasonPhrase, StatusCodes } from 'http-status-codes';

@Injectable()
export class AuthService {
  constructor(
    /**
     * Inject UserService
     */
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,

    /**
     * Inject JwtProvider
     */
    private readonly jwtProvider: JwtProvider,

    /**
     *
     */
    private readonly hashingProvider: HashingProviders,
  ) {}

  public async signUp(signUpDto: SignUpDto) {
    const user = await this.userService.createUser(signUpDto);
    const accessToken = await this.jwtProvider.generateToken(user);
    return {
      accessToken,
    };
  }

  public async signIn(signInDto: SignInDto) {
    const user = await this.userService.getUserByEmail(signInDto.email);

    const isValid = await this.hashingProvider.comparePassword(
      signInDto.password,
      user.password,
    );

    if (!isValid) {
      throw new UnauthorizedException(customErrorResponse(401, MESSAGE401));
    }

    const accessToken = await this.jwtProvider.generateToken(user);
    return { accessToken };
  }

  public async whoami(userJwt: JwtPayloadInterface | undefined) {
    if (!userJwt)
      throw new UnauthorizedException(customErrorResponse(401, MESSAGE401));
    const user = await this.userService.getUserByEmail(userJwt.email);
    return {
      code: StatusCodes.OK,
      status: getReasonPhrase(200),
      data: [user],
    };
  }
}
