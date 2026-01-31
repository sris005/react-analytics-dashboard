const KPIcard = ({ title, value, change }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{value}</h2>
      {change && (
        <p className="text-sm mt-2 text-gray-500">
          {change} since last month
        </p>
      )}
    </div>
  );
};

export default KPIcard;
