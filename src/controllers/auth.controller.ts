import { Body, Post, Route, Tags, Security } from 'tsoa';
import { AuthService, LoginCredentials, RegisterData, AuthResponse } from '../services/auth.service.js';
import { instanceToPlain } from 'class-transformer';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

@Route('auth')
@Tags('Authentication')
export class AuthController {
  private readonly authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  @Post('/register')
  public async register(@Body() requestBody: RegisterRequest): Promise<AuthResponse> {
    const registerData: RegisterData = {
      username: requestBody.username,
      email: requestBody.email,
      password: requestBody.password,
      full_name: requestBody.full_name,
      bio: requestBody.bio,
      avatar_url: requestBody.avatar_url,
      website_url: requestBody.website_url,
    };

    const result = await this.authService.register(registerData);
    
    return {
      user: instanceToPlain(result.user) as any,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    };
  }

  @Post('/login')
  public async login(@Body() requestBody: LoginRequest): Promise<AuthResponse> {
    const credentials: LoginCredentials = {
      email: requestBody.email,
      password: requestBody.password,
    };

    const result = await this.authService.login(credentials);
    
    return {
      user: instanceToPlain(result.user) as any,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    };
  }

  @Post('/refresh')
  public async refreshToken(@Body() requestBody: RefreshTokenRequest): Promise<{ accessToken: string; refreshToken: string }> {
    return await this.authService.refreshToken(requestBody.refreshToken);
  }

  @Post('/change-password')
  @Security('bearerAuth')
  public async changePassword(@Body() requestBody: ChangePasswordRequest): Promise<{ message: string }> {
    // Note: In a real implementation, you'd get the user ID from the authenticated request
    // For now, we'll need to modify this when we integrate with the middleware
    throw new Error('This endpoint needs to be integrated with authentication middleware');
  }
}
