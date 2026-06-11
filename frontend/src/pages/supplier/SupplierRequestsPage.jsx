import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import orderService from "../../services/orderService";

const SupplierRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchRequests();
  }, [keyword, page]);

  const fetchRequests = async () => {
    try {
      const response = await orderService.getOrders({
        keyword,
        page,
        limit: 10,
      });

      setRequests(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-green-700 mb-6">
          Vendor Requests
        </h1>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <SearchInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <FilterPanel />
        </div>

        <table className="w-full">
          <thead className="bg-green-100">
            <tr className="text-center">
              <th className="p-4">Order ID</th>
              <th>Product ID</th>
              <th>Supplier ID</th>
              <th>Vendor ID</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b text-center">
                <td className="p-4">{request.order_number}</td>
                <td>{request.product_id}</td>
                <td>{request.supplier_id}</td>
                <td>{request.vendor_id}</td>
                <td>{request.order_status}</td>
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

export default SupplierRequestsPage;