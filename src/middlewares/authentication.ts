import { Request, Response, NextFunction } from 'express';
import { JWTUtils } from '../utils/jwt.js';
import { AuthService } from '../services/auth.service.js';
import createError from 'http-errors';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        isAdmin: boolean;
      };
    }
  }
}

export interface AuthMiddlewareOptions {
  requireAdmin?: boolean;
  optional?: boolean;
}

/**
 * Authentication middleware
 */
export const authenticate = (options: AuthMiddlewareOptions = {}) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      const token = JWTUtils.extractTokenFromHeader(authHeader);

      // If token is optional and not provided, continue without authentication
      if (options.optional && !token) {
        return next();
      }

      // If token is required but not provided
      if (!token) {
        throw createError(401, 'Access token is required');
      }

      // Verify token and get user info
      const payload = JWTUtils.verifyAccessToken(token);
      
      // Check admin requirement
      if (options.requireAdmin && !payload.isAdmin) {
        throw createError(403, 'Admin access required');
      }

      // Attach user info to request
      req.user = {
        id: payload.userId,
        email: payload.email,
        isAdmin: payload.isAdmin,
      };

      next();
    } catch (error) {
      if (error instanceof Error && error.message.includes('jwt')) {
        return next(createError(401, 'Invalid or expired token'));
      }
      next(error);
    }
  };
};

/**
 * Require authentication (alias for authenticate with no options)
 */
export const requireAuth = authenticate();

/**
 * Require admin authentication
 */
export const requireAdmin = authenticate({ requireAdmin: true });

/**
 * Optional authentication (doesn't fail if no token provided)
 */
export const optionalAuth = authenticate({ optional: true });

/**
 * Get current user from request
 */
export const getCurrentUser = (req: Request) => {
  if (!req.user) {
    throw createError(401, 'User not authenticated');
  }
  return req.user;
};

/**
 * Check if current user is admin
 */
export const isAdmin = (req: Request): boolean => {
  return req.user?.isAdmin || false;
};

/**
 * Check if current user can access resource (owner or admin)
 */
export const canAccessResource = (req: Request, resourceUserId: number): boolean => {
  if (!req.user) return false;
  return req.user.id === resourceUserId || req.user.isAdmin;
};

// TSOA Authentication hook
export async function expressAuthentication(
  request: Request,
  securityName: string,
  scopes?: string[]
): Promise<any> {
  if (securityName === 'bearerAuth') {
    const token = JWTUtils.extractTokenFromHeader(request.headers.authorization);
    if (!token) {
      throw createError(401, 'Access token is required');
    }
    const payload = JWTUtils.verifyAccessToken(token);
    if (scopes && scopes.includes('admin') && !payload.isAdmin) {
      throw createError(403, 'Admin access required');
    }
    return { userId: payload.userId, email: payload.email, isAdmin: payload.isAdmin };
  }
  throw createError(401, 'Authentication method not supported');
}