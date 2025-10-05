export class CreateSearchQueryDTO {
  query_text!: string;
  results_count?: number;
  user_id?: number;
  ip_address?: string;
}
