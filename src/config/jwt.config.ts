import * as jwt from "jsonwebtoken";
import { SignOptions } from "jsonwebtoken";

export const jwtConfig = {
    secret: process.env.JWT_SECRET || 'default-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET || 'default-refresh-secret',
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d'
}

export interface JwtPayload {
    userId: number;
    email: string;
    username: string;
    role: string;
}

export class JwtService {
    static sign(payload: JwtPayload): string {
        const options: SignOptions = {
            expiresIn: jwtConfig.expiresIn as any,
        };
        return jwt.sign(payload, jwtConfig.secret as string, options);
    }

    static verify(token: string): JwtPayload {
        return jwt.verify(token, jwtConfig.secret as string) as JwtPayload;
    }

    static signRefresh(userId: number): string {
        const options: SignOptions = {
            expiresIn: jwtConfig.refreshTokenExpiresIn as any,
        };
        return jwt.sign({ userId }, jwtConfig.refreshTokenSecret as string, options);
    }

    static verifyRefresh(token: string): { userId: number } {
        return jwt.verify(token, jwtConfig.refreshTokenSecret as string) as { userId: number };
    }
}