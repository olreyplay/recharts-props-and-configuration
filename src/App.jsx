import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", revenue: 2400 },
  { month: "Feb", revenue: 3200 },
  { month: "Mar", revenue: 2800 },
  { month: "Apr", revenue: 4100 },
  { month: "May", revenue: 3700 },
];

function Card({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        // marginBottom: 16,
      }}
    >
      <h3 style={{ margin: "0 0 12px" }}>{title}</h3>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <p style={{ marginBottom: 30, opacity: 0.8, textAlign: "center" }}>
        The charts below use the same <code>data</code>. Only props change.
      </p>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {/* Option A: Minimal */}
        <Card title="Option A — Clean & Minimal">
          <LineChart width={520} height={260} data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366f1"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </Card>

        {/* Option B: Bold + formatted ticks */}
        <Card title="Option B — Bold Line + Currency Formatting">
          <LineChart width={520} height={260} data={data}>
            <CartesianGrid strokeDasharray="8 4" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip
              formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
            />
            <Legend />
            <Line
              type="linear"
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={4}
              dot={{ r: 6 }}
              activeDot={{ r: 9 }}
            />
          </LineChart>
        </Card>
      </div>
    </div>
  );
}
