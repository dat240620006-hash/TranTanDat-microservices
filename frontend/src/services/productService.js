import { productApi } from "./api";

export const productService = {
  getAll: async () => (await productApi.get("/products")).data,
  getById: async (id) => (await productApi.get(`/products/${id}`)).data,
  getByCategory: async (categoryId) => (await productApi.get(`/products/category/${categoryId}`)).data,
  getByBrand: async (brandId) => (await productApi.get(`/products/brand/${brandId}`)).data,
  search: async (keyword) => (await productApi.get("/products/search", { params: { keyword } })).data,
  getFeatured: async () => (await productApi.get("/products/featured")).data,
  filterByPrice: async (minPrice, maxPrice) =>
    (await productApi.get("/products/filter", { params: { minPrice, maxPrice } })).data,
  incrementView: async (id) => (await productApi.patch(`/products/${id}/view`)).data,
  create: async (data) => (await productApi.post("/products", data)).data,
  update: async (id, data) => (await productApi.put(`/products/${id}`, data)).data,
  delete: async (id) => (await productApi.delete(`/products/${id}`)).data,
};
