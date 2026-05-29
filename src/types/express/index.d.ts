import { JwtPayloadInterface } from '../../auth/interface/jwt.interface';

declare global {
  namespace Express {
    export interface Request {
      userJwt?: JwtPayloadInterface;
    }
  }
}
