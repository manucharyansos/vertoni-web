export interface AttributeSchemaItem {
  key: string;
  label: string;
  type?: "text" | "number" | "select" | "multiselect" | "boolean";
  options?: string | string[] | null;
  filterable?: boolean;
  required?: boolean;
}

export interface SpecificationItem {
  key?: string;
  label: string;
  value: string;
}

export interface Banner {
  id: number;
  title: string | null;
  subtitle: string | null;
  button_text: string | null;
  button_link: string | null;
  image: string | null;
  media?: string | null;
  media_type?: string | null;
  video?: string | null;
  link?: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Category {
  id: number;
  parent_id: number | null;
  type?: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  menu_title?: string | null;
  menu_description?: string | null;
  menu_image?: string | null;
  show_on_home?: boolean;
  home_sort_order?: number;
  home_title?: string | null;
  home_description?: string | null;
  home_image?: string | null;
  attribute_schema?: AttributeSchemaItem[];
  product_count?: number;
  is_active: boolean;
  sort_order: number;
  menu_order?: number;
  children?: Category[];
}

export interface ProductVariant {
  id: number;
  size?: string | null;
  color?: string | null;
  sku?: string | null;
  image?: string | null;
  price?: string | number | null;
  stock: number;
  is_active?: boolean;
  sort_order?: number;
  attributes?: SpecificationItem[];
}

export interface Product {
  id: number;
  category_id: number;
  sku?: string | null;
  name: string;
  slug: string;
  short_description: string | null;
  description?: string | null;
  price: string | number;
  old_price: string | number | null;
  display_price?: string | number | null;
  display_old_price?: string | number | null;
  stock: number;
  has_variants?: boolean;
  main_image: string | null;
  default_image?: string | null;
  available_colors?: string[];
  available_sizes?: string[];
  color_count?: number;
  is_active: boolean;
  is_featured: boolean;
  show_on_home?: boolean;
  home_sort_order?: number;
  highlights?: Array<string | { value: string }>;
  specifications?: SpecificationItem[];
  images?: Array<{
    id: number;
    image: string;
    url?: string;
    sort_order: number;
  }>;
  variants?: ProductVariant[];
  related_products?: Product[];
  category?: {
    id: number;
    name: string;
    slug: string;
    attribute_schema?: AttributeSchemaItem[];
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  links?: any;
  meta?: any;
}

export interface HomeSection {
  id: number;
  key?: string | null;
  type: string;
  eyebrow?: string | null;
  title: string | null;
  description?: string | null;
  button_text?: string | null;
  button_link?: string | null;
  image?: string | null;
  mobile_image?: string | null;
  video?: string | null;
  layout?: "full_bleed" | "split" | string;
  text_position?: "bottom_center" | "bottom_left" | "center" | string;
  theme?: "dark" | "light" | string;
  sort_order?: number;
  is_active?: boolean;
  category?: {
    id: number;
    name: string;
    slug: string;
  } | null;
}

export interface PublicSetting {
  id: number;
  key: string;
  group?: string | null;
  label?: string | null;
  value?: string | null;
  type?: string | null;
  is_public?: boolean;
  sort_order?: number;
}
