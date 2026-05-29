import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JsonWebTokenError, JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { customErrorResponse } from '../common/error/errorResponse';
import { MESSAGE401, MESSAGE500 } from '../common/error/errorMessage';
import { JwtPayloadInterface } from './interface/jwt.interface';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../public/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);

    if (!token)
      throw new UnauthorizedException(customErrorResponse(400, MESSAGE401));

    try {
      /**
       *  This is custom interface
       * Change this if the payload have new field
       */
      const payload: JwtPayloadInterface =
        await this.jwtService.verifyAsync(token);

      request.userJwt = payload;
    } catch (error) {
      if (error instanceof JsonWebTokenError) {
        throw new UnauthorizedException(customErrorResponse(400, MESSAGE401));
      }

      throw new InternalServerErrorException(
        customErrorResponse(400, MESSAGE500),
      );
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
