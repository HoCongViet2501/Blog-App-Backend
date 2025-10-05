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
