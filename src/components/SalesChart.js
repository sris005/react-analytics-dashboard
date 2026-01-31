import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { day: "1 Aug", thisYear: 18, lastYear: 10 },
  { day: "2 Aug", thisYear: 6, lastYear: 20 },
  { day: "3 Aug", thisYear: 19, lastYear: 12 },
  { day: "4 Aug", thisYear: 27, lastYear: 29 },
  { day: "5 Aug", thisYear: 30, lastYear: 31 },
  { day: "6 Aug", thisYear: 19, lastYear: 25 },
  { day: "7 Aug", thisYear: 20, lastYear: 13 },
];

const SalesChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="thisYear" fill="#4f46e5" />
        <Bar dataKey="lastYear" fill="#c7d2fe" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;
