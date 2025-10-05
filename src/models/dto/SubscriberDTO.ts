export type SubscriberStatus = 'active' | 'unsubscribed' | 'bounced';

export class CreateSubscriberDTO {
  email!: string;
  name?: string;
  status?: SubscriberStatus;
  verification_token?: string;
}

export class UpdateSubscriberDTO {
  name?: string;
  status?: SubscriberStatus;
  verification_token?: string;
  verified_at?: Date;
  unsubscribed_at?: Date;
}
