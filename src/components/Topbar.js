const Topbar = () => (
  <div className="bg-white shadow px-6 py-4 flex justify-between">
    <input className="border px-3 py-2 rounded w-1/3" placeholder="Search..." />
    <div className="flex gap-4 items-center">
      🔔
      <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center">A</div>
    </div>
  </div>
);
export default Topbar;
