export type SocialPlatform = 'twitter' | 'facebook' | 'linkedin' | 'reddit' | 'pinterest';

export class CreateSocialShareDTO {
  post_id!: number;
  platform!: SocialPlatform;
  share_count?: number;
}

export class UpdateSocialShareDTO {
  share_count?: number;
}
