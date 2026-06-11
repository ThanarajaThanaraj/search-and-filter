import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import invoiceService from "../../services/invoiceService";

const AdminInvoicesPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchInvoices();
  }, [keyword, page]);

  const fetchInvoices = async () => {
    try {
      const response = await invoiceService.getInvoices({
        keyword,
        page,
        limit: 10,
      });

      setInvoices(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Invoices
        </h1>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <SearchInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <FilterPanel />
        </div>

        <table className="w-full">
          <thead className="bg-blue-100">
            <tr className="text-center">
              <th className="p-4">ID</th>
              <th>Invoice Number</th>
              <th>Invoice Status</th>
              <th>Order ID</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b text-center">
                <td className="p-4">{invoice.id}</td>
                <td>{invoice.invoice_number}</td>
                <td>{invoice.invoice_status}</td>
                <td>{invoice.order_id}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6">
          <Pagination
            currentPage={page}
            onPageChange={setPage}
          />
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminInvoicesPage;