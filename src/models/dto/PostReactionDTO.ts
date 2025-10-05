export type ReactionType = 'like' | 'love' | 'insightful';

export class CreatePostReactionDTO {
  post_id!: number;
  user_id?: number;
  reaction_type?: ReactionType;
  ip_address?: string;
}
