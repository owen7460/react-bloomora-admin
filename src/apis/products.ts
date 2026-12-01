import http from "@/apis/client";
import type {
  GetProductsResponse,
  CreateProductPayload,
  CreateProductResponse,
  UpdateProductPayload,
  UpdateProductResponse,
  DeleteProductResponse,
  GetProductResponse,
  GetStockHealthRateResponse,
  GetInventoryValueResponse,
} from "@/types/products";
import type { TotalStock } from "@/types/totalStock";
const getProduct = async (id: number): Promise<GetProductResponse> => {
  const res = await http.get<GetProductResponse>(`/products/${id}`);
  return res.data;
};

const getProducts = async (
  page: number = 1,
  pageSize: number = 25,
): Promise<GetProductsResponse> => {
  const res = await http.get<GetProductsResponse>(
    `/products/?page=${page}&pageSize=${pageSize}`,
  );
  return res.data;
};

const createProduct = async (
  payload: CreateProductPayload,
): Promise<CreateProductResponse> => {
  const res = await http.post<CreateProductResponse>("/products", payload);
  return res.data;
};

const updateProduct = async (
  id: number,
  payload: UpdateProductPayload,
): Promise<UpdateProductResponse> => {
  const res = await http.patch<UpdateProductResponse>(
    `/products/${id}`,
    payload,
  );
  return res.data;
};

const deleteProduct = async (id: number): Promise<DeleteProductResponse> => {
  const res = await http.delete<DeleteProductResponse>(`/products/${id}`);
  return res.data;
};

const getTotalStock = async (): Promise<TotalStock> => {
  const res = await http.get<TotalStock>(`/products/total`);
  return res.data;
};

const getStockHealthRate = async (): Promise<GetStockHealthRateResponse> => {
  const res = await http.get<GetStockHealthRateResponse>(
    `/products/stock-health-rate`,
  );
  return res.data;
};

const getLowestStockItem = async (
  limit: number,
): Promise<GetProductsResponse> => {
  const res = await http.get<GetProductsResponse>(
    `/products/lowest-stock-items?limit=${limit}`,
  );
  return res.data;
};

const getInventoryValue = async (): Promise<GetInventoryValueResponse> => {
  const res = await http.get<GetInventoryValueResponse>(
    `/products/inventory-value`,
  );
  return res.data;
};

export {
  getProduct,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getTotalStock,
  getStockHealthRate,
  getLowestStockItem,
  getInventoryValue,
};
