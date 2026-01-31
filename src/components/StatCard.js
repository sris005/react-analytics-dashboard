const StatCard = ({ title, value, change, color, progress }) => {
  const isPositive = typeof change === "string" && change.startsWith("+");

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500 uppercase">{title}</p>
        <div className={`w-10 h-10 rounded-full ${color}`} />
      </div>

      <h2 className="text-2xl font-bold mt-4">{value}</h2>

      {change && (
        <p className={`text-sm mt-2 ${isPositive ? "text-green-600" : "text-red-600"}`}>
          {change} since last month
        </p>
      )}

      {progress && (
        <div className="mt-4 h-2 bg-gray-200 rounded">
          <div className="h-2 bg-indigo-600 rounded w-[75%]" />
        </div>
      )}
    </div>
  );
};

export default StatCard;
