import bcrypt from 'bcrypt';
import { User } from '../models/entities/UserEntity.js';
import { UserRepository } from '../repository/user.repository.js';
import { JWTUtils } from '../utils/jwt.js';
import { PasswordValidator, InputSanitizer } from '../utils/validation.js';
import createError from 'http-errors';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
}

export interface AuthResponse {
  user: Omit<User, 'password_hash'>;
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    // Validate input
    const emailValidation = PasswordValidator.validateEmail(data.email);
    if (!emailValidation) {
      throw createError(400, 'Invalid email format');
    }

    const usernameValidation = PasswordValidator.validateUsername(data.username);
    if (!usernameValidation.isValid) {
      throw createError(400, `Username validation failed: ${usernameValidation.errors.join(', ')}`);
    }

    const passwordValidation = PasswordValidator.validatePassword(data.password);
    if (!passwordValidation.isValid) {
      throw createError(400, `Password validation failed: ${passwordValidation.errors.join(', ')}`);
    }

    // Sanitize inputs
    const sanitizedEmail = InputSanitizer.sanitizeEmail(data.email);
    const sanitizedUsername = InputSanitizer.sanitizeUsername(data.username);

    // Check if user already exists
    const existingUser = await this.userRepository.findUserByEmail(sanitizedEmail);
    if (existingUser) {
      throw createError(409, 'User with this email already exists');
    }

    // Check if username is taken
    const existingUsername = await this.userRepository.findUserByUsername(sanitizedUsername);
    if (existingUsername) {
      throw createError(409, 'Username is already taken');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, 12);

    // Create user
    const userData = {
      username: sanitizedUsername,
      email: sanitizedEmail,
      password_hash: passwordHash,
      full_name: data.full_name,
      bio: data.bio,
      avatar_url: data.avatar_url,
      website_url: data.website_url,
      is_active: true,
      is_admin: false,
    };

    const user = await this.userRepository.createUser(userData);

    // Generate tokens
    const accessToken = JWTUtils.generateAccessToken(user);
    const refreshToken = JWTUtils.generateRefreshToken(user);

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { email, password } = credentials;

    // Validate email format
    const emailValidation = PasswordValidator.validateEmail(email);
    if (!emailValidation) {
      throw createError(400, 'Invalid email format');
    }

    // Sanitize email
    const sanitizedEmail = InputSanitizer.sanitizeEmail(email);

    // Find user by email
    const user = await this.userRepository.findUserByEmail(sanitizedEmail);
    if (!user) {
      throw createError(401, 'Invalid email or password');
    }

    // Check if user is active
    if (!user.is_active) {
      throw createError(401, 'Account is deactivated');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw createError(401, 'Invalid email or password');
    }

    // Generate tokens
    const accessToken = JWTUtils.generateAccessToken(user);
    const refreshToken = JWTUtils.generateRefreshToken(user);

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = JWTUtils.verifyRefreshToken(refreshToken);
      const user = await this.userRepository.findUserById(payload.userId);

      if (!user || !user.is_active) {
        throw createError(401, 'Invalid refresh token');
      }

      // Generate new tokens
      const newAccessToken = JWTUtils.generateAccessToken(user);
      const newRefreshToken = JWTUtils.generateRefreshToken(user);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      };
    } catch (error) {
      throw createError(401, 'Invalid refresh token');
    }
  }

  /**
   * Verify access token and get user
   */
  async verifyToken(accessToken: string): Promise<User> {
    try {
      const payload = JWTUtils.verifyAccessToken(accessToken);
      const user = await this.userRepository.findUserById(payload.userId);

      if (!user || !user.is_active) {
        throw createError(401, 'Invalid token');
      }

      return user;
    } catch (error) {
      throw createError(401, 'Invalid token');
    }
  }

  /**
   * Change user password
   */
  async changePassword(userId: number, currentPassword: string, newPassword: string): Promise<void> {
    const user = await this.userRepository.findUserById(userId);
    if (!user) {
      throw createError(404, 'User not found');
    }

    // Validate new password
    const passwordValidation = PasswordValidator.validatePassword(newPassword);
    if (!passwordValidation.isValid) {
      throw createError(400, `New password validation failed: ${passwordValidation.errors.join(', ')}`);
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isCurrentPasswordValid) {
      throw createError(400, 'Current password is incorrect');
    }

    // Check if new password is different from current
    const isSamePassword = await bcrypt.compare(newPassword, user.password_hash);
    if (isSamePassword) {
      throw createError(400, 'New password must be different from current password');
    }

    // Hash new password
    const newPasswordHash = await bcrypt.hash(newPassword, 12);

    // Update password
    await this.userRepository.updateUser(userId, { password_hash: newPasswordHash });
  }
}