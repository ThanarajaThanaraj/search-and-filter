import { useEffect, useState } from "react";

const useSearch = (fetchFunction) => {
  const [keyword, setKeyword] = useState("");
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword, filters, page]);

  const loadData = async () => {
    try {
      setLoading(true);

      const response = await fetchFunction({
        keyword,
        page,
        ...filters,
      });

      setData(response.data.items);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    keyword,
    setKeyword,
    filters,
    setFilters,
    page,
    setPage,
    data,
    loading,
  };
};

export default useSearch;