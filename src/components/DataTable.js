const DataTable = ({ users }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <h2 className="font-semibold mb-4">Recent Users</h2>
    <table className="w-full">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Amount</th>
          <th className="p-3 text-left">Status</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u, i) => (
          <tr key={i} className="border-b">
            <td className="p-3">{u.name}</td>
            <td className="p-3">${u.amount}</td>
            <td className="p-3">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                {u.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
export default DataTable;
