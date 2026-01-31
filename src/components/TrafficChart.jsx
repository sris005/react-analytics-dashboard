import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Desktop", value: 63 },
  { name: "Tablet", value: 15 },
  { name: "Mobile", value: 22 },
];

const COLORS = ["#4f46e5", "#ef4444", "#f59e0b"];

const TrafficChart = () => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} innerRadius={60} outerRadius={90} dataKey="value">
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};

export default TrafficChart;
