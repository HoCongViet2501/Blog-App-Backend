export type CommentStatus = 'pending' | 'approved' | 'spam' | 'deleted';

export class CreateCommentDTO {
  post_id!: number;
  user_id?: number;
  parent_comment_id?: number;
  author_name?: string;
  author_email?: string;
  content!: string;
  status?: CommentStatus;
  ip_address?: string;
  user_agent?: string;
  is_author_reply?: boolean;
}

export class UpdateCommentDTO {
  content?: string;
  status?: CommentStatus;
  is_author_reply?: boolean;
}
