import { orderApi } from "./api";

export const orderService = {
  getAll: async () => (await orderApi.get("/orders")).data,
  getById: async (id) => (await orderApi.get(`/orders/${id}`)).data,
  getByCode: async (code) => (await orderApi.get(`/orders/code/${code}`)).data,
  getByCustomerPhone: async (phone) => (await orderApi.get("/orders/customer", { params: { phone } })).data,
  getHistory: async (id) => (await orderApi.get(`/orders/${id}/history`)).data,
  create: async (data) => (await orderApi.post("/orders", data)).data,
  update: async (id, data) => (await orderApi.put(`/orders/${id}`, data)).data,
  updateStatus: async (id, status, note) =>
    (await orderApi.patch(`/orders/${id}/status`, null, { params: { status, note } })).data,
  delete: async (id) => (await orderApi.delete(`/orders/${id}`)).data,
};
