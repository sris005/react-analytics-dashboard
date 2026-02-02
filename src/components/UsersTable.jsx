const users = [
  { name: "Rahul", amount: "$1200", status: "Active" },
  { name: "Anjali", amount: "$1500", status: "Active" },
  { name: "Amit", amount: "$800", status: "Inactive" },
];

const UsersTable = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Recent Users</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500">
            <th>Name</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i} className="border-t">
              <td>{u.name}</td>
              <td>{u.amount}</td>
              <td>{u.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;

