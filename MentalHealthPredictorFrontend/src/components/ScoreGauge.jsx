const SCORE_MIN = 0;
const SCORE_MAX = 10;

function getZone(score) {
  if (score < 4) {
    return { label: 'Needs attention', color: '#ff7a7a', glow: 'rgba(255,122,122,0.35)' };
  }
  if (score < 7) {
    return { label: 'Moderate balance', color: '#ffc971', glow: 'rgba(255,201,113,0.35)' };
  }
  return { label: 'Thriving', color: '#49d9c8', glow: 'rgba(73,217,200,0.35)' };
}

export default function ScoreGauge({ score }) {
  const clamped = Math.min(Math.max(score, SCORE_MIN), SCORE_MAX);
  const pct = (clamped - SCORE_MIN) / (SCORE_MAX - SCORE_MIN);

  // Arc geometry: 270deg sweep, radius 90, centered in a 220x180 viewbox
  const r = 90;
  const circumference = 2 * Math.PI * r * (270 / 360);
  const dashOffset = circumference * (1 - pct);
  const zone = getZone(clamped);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[220px] w-[220px]">
        <svg viewBox="0 0 220 220" className="h-full w-full -rotate-[225deg]">
          <circle
            cx="110"
            cy="110"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="14"
            strokeDasharray={`${circumference} ${2 * Math.PI * r}`}
            strokeLinecap="round"
          />
          <circle
            cx="110"
            cy="110"
            r={r}
            fill="none"
            stroke={zone.color}
            strokeWidth="14"
            strokeDasharray={`${circumference} ${2 * Math.PI * r}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1), stroke 0.6s ease',
              filter: `drop-shadow(0 0 10px ${zone.glow})`
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl font-semibold text-ink">{clamped.toFixed(2)}</span>
          <span className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">out of {SCORE_MAX}</span>
        </div>
      </div>
      <div
        className="mt-4 rounded-full border px-4 py-1.5 text-sm font-medium"
        style={{ borderColor: `${zone.color}55`, color: zone.color, background: `${zone.color}14` }}
      >
        {zone.label}
      </div>
    </div>
  );
}
