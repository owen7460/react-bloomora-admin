export interface Product {
  id: number;
  category_id: number | null;
  name: string;
  sku: string;
  cost_price: number;
  price: number;
  stock_quantity: number;
  low_stock_threshold: number;
  unit: string;
  image_url: string | null;
  description: string | null;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface GetProductResponse {
  code: number;
  message: string;
  data: Product;
}

export interface GetProductsResponse {
  code: number;
  message: string;
  data: Product[];
}

export interface CreateProductPayload {
  name: string;
  sku: string;
  description?: string | null;
  category_id?: number | null;
  price: number;
  cost_price?: number | null;
  stock_quantity: number;
  low_stock_threshold: number;
  unit: string;
  image_url?: string | null;
}

export interface CreateProductResponse {
  code: number;
  message: string;
  data: Product;
}

export interface UpdateProductPayload {
  name?: string;
  sku?: string;
  price?: number;
  stock_quantity?: number;
}

export interface UpdateProductResponse {
  code: number;
  message: string;
  data: Product;
}

export interface DeleteProductResponse {
  code: number;
  message: string;
  data: Product;
}

export interface GetStockHealthRateResponse {
  code: number;
  message: string;
  data: number;
}

export interface GetInventoryValueResponse {
  code: number;
  message: string;
  data: number;
}
