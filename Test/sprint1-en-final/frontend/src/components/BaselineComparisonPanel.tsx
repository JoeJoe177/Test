import { DashboardData } from '../api/client';

interface Props {
  data: DashboardData;
}

function formatMinutes(value: number | null | undefined) {
  return value == null ? '-' : `${value.toFixed(0)} min`;
}

function formatPercent(value: number | null | undefined) {
  return value == null ? '-' : `${(value * 100).toFixed(0)}%`;
}

function formatNumber(value: number | null | undefined, digits = 1) {
  return value == null ? '-' : value.toFixed(digits);
}

export default function BaselineComparisonPanel({ data }: Props) {
  const bl = data.baseline;
  if (!bl) return null;

  const rows = [
    {
      label: 'Sleep duration',
      current: formatMinutes(data.total_sleep_minutes),
      seven: formatMinutes(bl.avg_sleep_minutes_7d),
      thirty: formatMinutes(bl.avg_sleep_minutes_30d),
    },
    {
      label: 'Sleep efficiency',
      current: formatPercent(data.sleep_efficiency),
      seven: formatPercent(bl.avg_efficiency_7d),
      thirty: formatPercent(bl.avg_efficiency_30d),
    },
    {
      label: 'Bed exits',
      current: formatNumber(data.bed_exit_count, 0),
      seven: formatNumber(bl.avg_bed_exit_count_7d),
      thirty: formatNumber(bl.avg_bed_exit_count_30d),
    },
    {
      label: 'Longest out of bed',
      current: formatMinutes(data.longest_out_of_bed_minutes),
      seven: '-',
      thirty: formatMinutes(bl.avg_longest_out_of_bed_30d),
    },
    {
      label: 'Average heart rate',
      current: data.avg_heart_rate == null ? '-' : `${data.avg_heart_rate.toFixed(0)} bpm`,
      seven: '-',
      thirty: bl.avg_heart_rate_30d == null ? '-' : `${bl.avg_heart_rate_30d.toFixed(0)} bpm`,
    },
    {
      label: 'Average breathing rate',
      current: data.avg_breathing_rate == null ? '-' : `${data.avg_breathing_rate.toFixed(0)} /min`,
      seven: '-',
      thirty: bl.avg_breathing_rate_30d == null ? '-' : `${bl.avg_breathing_rate_30d.toFixed(0)} /min`,
    },
  ];

  return (
    <div className="card">
      <h3 style={{ marginBottom: 12 }}>Baseline Comparison</h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Selected day</th>
              <th>7-day average</th>
              <th>30-day average</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td>{row.current}</td>
                <td>{row.seven}</td>
                <td>{row.thirty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
