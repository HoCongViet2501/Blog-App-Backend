export class CreateTagDTO {
  name!: string;
  slug!: string;
  description?: string;
}

export class UpdateTagDTO {
  name?: string;
  slug?: string;
  description?: string;
}
