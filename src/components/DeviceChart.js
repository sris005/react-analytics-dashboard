import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#4f46e5", "#ef4444", "#f59e0b"];

const DeviceChart = ({ data }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <h2 className="font-semibold mb-4">Traffic by Device</h2>
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" innerRadius={60} outerRadius={100}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  </div>
);
export default DeviceChart;
