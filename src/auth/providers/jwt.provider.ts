import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { User } from '../../users/users.entity';
import { JwtService } from '@nestjs/jwt';
import jwtConfig from '../../config/jwt.config';
import { type ConfigType } from '@nestjs/config';
import { customErrorResponse } from '../../common/error/errorResponse';
import { MESSAGE500 } from '../../common/error/errorMessage';

@Injectable()
export class JwtProvider {
  constructor(
    /**
     * Inject jwtConfig
     */
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly jwtService: JwtService,
  ) {}

  public async generateToken(user: User): Promise<string> {
    try {
      const expiresIn = parseInt(String(this.jwtConfiguration.accessTokenTTL));
      const accessToken = await this.jwtService.signAsync(
        {
          sub: user.id,
          email: user.email,
        },
        {
          audience: this.jwtConfiguration.audience,
          issuer: this.jwtConfiguration.issuer,
          secret: this.jwtConfiguration.secret,
          expiresIn,
        },
      );

      return accessToken;
    } catch {
      throw new InternalServerErrorException(
        customErrorResponse(500, MESSAGE500),
      );
    }
  }
}
