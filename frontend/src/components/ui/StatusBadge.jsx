const StatusBadge = ({ status }) => {
  let color = "bg-gray-500";

  if (status === "Active")
    color = "bg-green-500";

  if (status === "Pending")
    color = "bg-yellow-500";

  if (status === "Inactive")
    color = "bg-red-500";

  return (
    <span
      className={`${color} text-white px-3 py-1 rounded-full text-sm`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;