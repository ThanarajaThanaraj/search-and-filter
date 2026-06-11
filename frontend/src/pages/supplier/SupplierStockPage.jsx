import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import productService from "../../services/productService";

const SupplierStockPage = () => {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, [keyword, page]);

  const fetchProducts = async () => {
    try {
      const response = await productService.getProducts({
        keyword,
        page,
        limit: 10,
      });

      setProducts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-green-700 mb-6">
          Stock List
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
              <th className="p-4">ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock Status</th>
              <th>Product Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b text-center">
                <td className="p-4">{product.id}</td>
                <td>{product.product_name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>{product.stock_status}</td>
                <td>{product.product_status}</td>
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

export default SupplierStockPage;