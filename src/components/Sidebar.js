const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">Acme Inc</h1>

      <ul className="space-y-4 text-gray-300">
        <li className="text-indigo-400 font-semibold">Dashboard</li>
        <li className="hover:text-white">Customers</li>
        <li className="hover:text-white">Products</li>
        <li className="hover:text-white">Account</li>
        <li className="hover:text-white">Settings</li>
        <li className="hover:text-white">Login</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
