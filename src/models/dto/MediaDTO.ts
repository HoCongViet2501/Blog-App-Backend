export class CreateMediaDTO {
  file_url!: string;
  file_name!: string;
  file_type?: string;
  file_size_bytes?: number;
  alt_text?: string;
  caption?: string;
  uploaded_by_id?: number;
  post_id?: number;
}

export class UpdateMediaDTO {
  alt_text?: string;
  caption?: string;
  post_id?: number;
}
