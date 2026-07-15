import { DashboardData } from '../api/client';

interface Props {
  data: DashboardData;
}

function average(values: number[]) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function formatTime(iso: string | null) {
  if (!iso) return '-';
  return new Date(iso).toLocaleString('en-AU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function DataCoveragePanel({ data }: Props) {
  const bedConfidence = average(data.bed_events.map((event) => event.confidence));
  const vitalConfidence = average(data.vital_samples.map((sample) => sample.confidence));
  const lowConfidenceEvents = data.bed_events.filter((event) => event.confidence < 0.75).length;
  const lowConfidenceVitals = data.vital_samples.filter((sample) => sample.confidence < 0.75).length;

  return (
    <div className="card">
      <h3 style={{ marginBottom: 12 }}>Data Coverage & Confidence</h3>
      <div className="metric-grid">
        <div className="metric-item">
          <div className="label">Bed events</div>
          <div className="value">{data.bed_events.length}</div>
        </div>
        <div className="metric-item">
          <div className="label">Vital samples</div>
          <div className="value">{data.vital_samples.length}</div>
        </div>
        <div className="metric-item">
          <div className="label">Avg bed confidence</div>
          <div className="value">{bedConfidence == null ? '-' : `${(bedConfidence * 100).toFixed(0)}%`}</div>
        </div>
        <div className="metric-item">
          <div className="label">Avg vital confidence</div>
          <div className="value">{vitalConfidence == null ? '-' : `${(vitalConfidence * 100).toFixed(0)}%`}</div>
        </div>
        <div className="metric-item">
          <div className="label">Low-confidence rows</div>
          <div className="value">{lowConfidenceEvents + lowConfidenceVitals}</div>
        </div>
        <div className="metric-item">
          <div className="label">Latest update</div>
          <div className="value" style={{ fontSize: 15 }}>{formatTime(data.last_updated)}</div>
        </div>
      </div>
    </div>
  );
}
