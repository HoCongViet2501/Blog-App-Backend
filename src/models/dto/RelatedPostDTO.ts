export class CreateRelatedPostDTO {
  post_id!: number;
  related_post_id!: number;
  relevance_score?: number;
}

export class UpdateRelatedPostDTO {
  relevance_score?: number;
}
