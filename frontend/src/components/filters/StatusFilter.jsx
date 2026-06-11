const StatusFilter = ({
  statuses,
  value,
  onChange
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
      w-full
      px-4 py-3
      rounded-2xl
      bg-white/20
      backdrop-blur-lg
      border border-white/30
      shadow-lg
      focus:ring-2
      focus:ring-purple-500"
    >
      <option value="">All Status</option>

      {statuses.map((status) => (
        <option
          key={status}
          value={status}
        >
          {status}
        </option>
      ))}
    </select>
  );
};

export default StatusFilter;