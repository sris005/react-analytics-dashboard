import KPIcard from "../components/KPIcard";
import SalesChart from "../components/SalesChart";
import TrafficChart from "../components/TrafficChart";
import UsersTable from "../components/UsersTable";

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        Interactive Analytics Dashboard
      </h1>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <KPIcard title="Budget" value="$24k" change="-12%" />
        <KPIcard title="Customers" value="1.6k" change="+16%" />
        <KPIcard title="Tasks Progress" value="75.5%" />
        <KPIcard title="Total Profit" value="$23k" />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Latest Sales</h2>
          <SalesChart />
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Traffic by Device</h2>
          <TrafficChart />
        </div>
      </div>

      {/* TABLE */}
      <UsersTable />
    </div>
  );
};

export default Dashboard;
