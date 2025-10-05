export class CreatePostRevisionDTO {
  post_id!: number;
  title?: string;
  content?: string;
  excerpt?: string;
  revised_by_id?: number;
  revision_note?: string;
}
