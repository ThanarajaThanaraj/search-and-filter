import api from "../utils/api";

const invoiceService = {
  getInvoices: (params) =>
    api.get("/invoices/search", { params }),

  getInvoiceById: (id) =>
    api.get(`/invoices/${id}`),

  createInvoice: (data) =>
    api.post("/invoices", data),

  updateInvoiceStatus: (id, data) =>
    api.put(`/invoices/${id}`, data),

  deleteInvoice: (id) =>
    api.delete(`/invoices/${id}`)
};

export default invoiceService;