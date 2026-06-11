import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import orderService from "../../services/orderService";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchOrders();
  }, [keyword, page]);

  const fetchOrders = async () => {
    try {
      const response = await orderService.getOrders({
        keyword,
        page,
        limit: 10,
      });

      setOrders(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Orders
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
              <th>Order Number</th>
              <th>Order Status</th>
              <th>Product ID</th>
              <th>Supplier ID</th>
              <th>Vendor ID</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b text-center">
                <td className="p-4">{order.id}</td>
                <td>{order.order_number}</td>
                <td>{order.order_status}</td>
                <td>{order.product_id}</td>
                <td>{order.supplier_id}</td>
                <td>{order.vendor_id}</td>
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

export default AdminOrdersPage;