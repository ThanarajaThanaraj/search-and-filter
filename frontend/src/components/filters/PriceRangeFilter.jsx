const PriceRangeFilter = ({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="number"
        placeholder="Minimum Price"
        value={minPrice}
        onChange={(e) =>
          setMinPrice(e.target.value)
        }
        className="
        px-4 py-3
        rounded-2xl
        bg-white/20
        backdrop-blur-lg
        border border-white/30
        shadow-lg"
      />

      <input
        type="number"
        placeholder="Maximum Price"
        value={maxPrice}
        onChange={(e) =>
          setMaxPrice(e.target.value)
        }
        className="
        px-4 py-3
        rounded-2xl
        bg-white/20
        backdrop-blur-lg
        border border-white/30
        shadow-lg"
      />

    </div>
  );
};

export default PriceRangeFilter;