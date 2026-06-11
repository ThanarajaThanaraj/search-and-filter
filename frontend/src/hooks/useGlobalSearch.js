import { useEffect, useState } from "react";
import searchService from "../services/searchService";

const useGlobalSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResults();
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const fetchResults = async () => {
    try {
      if (!query) {
        setResults([]);
        return;
      }

      const response = await searchService.globalSearch(query);

      setResults(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    query,
    setQuery,
    results,
  };
};

export default useGlobalSearch;