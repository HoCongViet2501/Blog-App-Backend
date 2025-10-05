export class CreateCategoryDTO {
  name!: string;
  slug!: string;
  description?: string;
  parent_category_id?: number;
  display_order?: number;
  is_active?: boolean;
}

export class UpdateCategoryDTO {
  name?: string;
  slug?: string;
  description?: string;
  parent_category_id?: number;
  display_order?: number;
  is_active?: boolean;
}
