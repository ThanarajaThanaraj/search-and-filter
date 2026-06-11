import api from "../utils/api";

const vendorService = {
  getVendors: (params) =>
    api.get("/vendors/search", { params }),

  getVendorById: (id) =>
    api.get(`/vendors/${id}`),

  createVendor: (data) =>
    api.post("/vendors", data),

  updateVendor: (id, data) =>
    api.put(`/vendors/${id}`, data),

  deleteVendor: (id) =>
    api.delete(`/vendors/${id}`)
};

export default vendorService;