import { orderApi } from "./api";

export const voucherService = {
  getAll: async () => (await orderApi.get("/vouchers")).data,
  getActive: async () => (await orderApi.get("/vouchers/active")).data,
  getByCode: async (code) => (await orderApi.get(`/vouchers/${code}`)).data,
  create: async (data) => (await orderApi.post("/vouchers", data)).data,
  update: async (id, data) => (await orderApi.put(`/vouchers/${id}`, data)).data,
  delete: async (id) => (await orderApi.delete(`/vouchers/${id}`)).data,
  apply: async (code, orderAmount) =>
    (await orderApi.post("/vouchers/apply", null, { params: { code, orderAmount } })).data,
};
