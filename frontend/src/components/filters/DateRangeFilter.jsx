const DateRangeFilter = ({
  startDate,
  endDate,
  setStartDate,
  setEndDate
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="date"
        value={startDate}
        onChange={(e) =>
          setStartDate(e.target.value)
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
        type="date"
        value={endDate}
        onChange={(e) =>
          setEndDate(e.target.value)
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

export default DateRangeFilter;