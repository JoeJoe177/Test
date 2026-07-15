import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { DashboardData } from '../api/client';

interface Props {
  data: DashboardData;
}

const colors = ['#f59e0b', '#38bdf8', '#2563eb'];

export default function SleepCompositionChart({ data }: Props) {
  const chartData = [
    { name: 'Awake', value: data.awake_minutes ?? 0 },
    { name: 'Light sleep', value: data.light_sleep_minutes ?? 0 },
    { name: 'Deep sleep', value: data.deep_sleep_minutes ?? 0 },
  ].filter((item) => item.value > 0);

  return (
    <div className="card">
      <h3 style={{ marginBottom: 12 }}>Sleep Stage Composition</h3>
      {chartData.length === 0 ? (
        <p style={{ color: '#64748b' }}>No sleep-stage summary data available</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 260px) 1fr', gap: 16, alignItems: 'center' }}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={86} paddingAngle={2}>
                {chartData.map((item, index) => (
                  <Cell key={item.name} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value} min`, 'Duration']} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gap: 10 }}>
            {chartData.map((item, index) => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span>
                  <span style={{ background: colors[index], width: 10, height: 10, borderRadius: 999, display: 'inline-block', marginRight: 8 }} />
                  {item.name}
                </span>
                <strong>{item.value} min</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
