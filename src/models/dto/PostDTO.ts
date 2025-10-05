export type PostType = 'article' | 'news' | 'tutorial';
export type PostStatus = 'draft' | 'published' | 'archived';

export class CreatePostDTO {
  title!: string;
  slug!: string;
  excerpt?: string;
  content!: string;
  featured_image_url?: string;
  author_id!: number;
  category_id?: number;
  post_type?: PostType;
  status?: PostStatus;
  is_featured?: boolean;
  is_comments_enabled?: boolean;
  reading_time_minutes?: number;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  published_at?: Date;
}

export class UpdatePostDTO {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  featured_image_url?: string;
  category_id?: number;
  post_type?: PostType;
  status?: PostStatus;
  is_featured?: boolean;
  is_comments_enabled?: boolean;
  reading_time_minutes?: number;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  published_at?: Date;
}
