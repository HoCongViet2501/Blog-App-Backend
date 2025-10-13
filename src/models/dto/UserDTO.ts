export class CreateUserDTO {
  username!: string;
  email!: string;
  password_hash!: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
  is_active?: boolean;
  is_admin?: boolean;
}

export class UpdateUserDTO {
  username?: string;
  email?: string;
  password_hash?: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
  is_active?: boolean;
  is_admin?: boolean;
}

export class RegisterUserDTO {
  username!: string;
  email!: string;
  password!: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
}

export class LoginUserDTO {
  email!: string;
  password!: string;
}

export class ChangePasswordDTO {
  currentPassword!: string;
  newPassword!: string;
}

export class UserResponseDTO {
  id!: number;
  username!: string;
  email!: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  website_url?: string;
  is_active!: boolean;
  is_admin!: boolean;
  created_at!: Date;
  updated_at!: Date;
}