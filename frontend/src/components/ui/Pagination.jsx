const Pagination = ({
  page,
  totalPages,
  setPage
}) => {
  return (
    <div className="flex gap-3 justify-center mt-5">

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Prev
      </button>

      <span className="px-4 py-2">
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;