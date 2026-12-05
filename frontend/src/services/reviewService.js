import { productApi } from "./api";

export const reviewService = {
  getAll: async () => (await productApi.get("/reviews")).data,
  getByProduct: async (productId) => (await productApi.get(`/reviews/product/${productId}`)).data,
  getSummary: async (productId) => (await productApi.get(`/reviews/product/${productId}/summary`)).data,
  create: async (data) => (await productApi.post("/reviews", data)).data,
  delete: async (id) => (await productApi.delete(`/reviews/${id}`)).data,
};
