import { orderApi } from "./api";

export const cartService = {
  getByCustomer: async (customerId = 1) => (await orderApi.get(`/carts/customer/${customerId}`)).data,
  addItem: async (cartId, data) => (await orderApi.post(`/cart-items/cart/${cartId}`, data)).data,
  updateQuantity: async (itemId, quantity) =>
    (await orderApi.put(`/cart-items/${itemId}/quantity`, null, { params: { quantity } })).data,
  removeItem: async (itemId) => (await orderApi.delete(`/cart-items/${itemId}`)).data,
};
