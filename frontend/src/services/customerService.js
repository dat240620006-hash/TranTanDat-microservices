import { customerApi } from "./api";

export const customerService = {
  getAll: () => customerApi.get("/customers").then((res) => res.data),
  getById: (id) => customerApi.get(`/customers/${id}`).then((res) => res.data),
  getByPhone: (phone) => customerApi.get(`/customers/phone/${encodeURIComponent(phone)}`).then((res) => res.data),
  search: (keyword) =>
    customerApi.get("/customers/search", { params: { keyword } }).then((res) => res.data),
  create: (payload) => customerApi.post("/customers", payload).then((res) => res.data),
  update: (id, payload) => customerApi.put(`/customers/${id}`, payload).then((res) => res.data),
  delete: (id) => customerApi.delete(`/customers/${id}`),
};
