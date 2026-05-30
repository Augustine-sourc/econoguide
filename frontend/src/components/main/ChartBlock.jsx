import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

export default function ChartBlock({ chartData }) {
  if (!chartData?.labels) return null;

  const isMultiSeries = chartData.values && typeof chartData.values === 'object' && !Array.isArray(chartData.values);

  // build recharts data array
  const data = chartData.labels.map((label, i) => {
    const point = { label };
    if (isMultiSeries) {
      Object.entries(chartData.values).forEach(([key, arr]) => {
        point[key] = arr[i];
      });
    } else {
      point.value = chartData.values[i];
    }
    return point;
  });

  const seriesKeys = isMultiSeries ? Object.keys(chartData.values) : ['value'];

  return (
    <div className="mt-3 rounded-xl bg-white/80 p-4">
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: '#6366f1' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6366f1' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '10px',
              border: 'none',
              backgroundColor: '#eef2ff',
              fontSize: '12px',
            }}
          />
          {isMultiSeries && <Legend wrapperStyle={{ fontSize: '12px' }} />}
          {seriesKeys.map((key, i) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={2.5}
              dot={{ r: 4, fill: COLORS[i % COLORS.length] }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
