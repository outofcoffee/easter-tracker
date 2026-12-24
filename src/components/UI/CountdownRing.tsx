import { useEffect, useState } from 'react';

/** Frozen timer values captured at the moment the countdown was paused */
export interface PausedSnapshot {
  /** Milliseconds remaining when paused */
  remainingMs: number;
  /** Total interval length in ms at the time of pausing */
  totalMs: number;
}

interface CountdownRingProps {
  /** Timestamp (ms) at which the content swaps; drives the arc while running */
  deadline: number;
  /** Total length of the current interval in ms */
  totalDuration: number;
  /** Frozen snapshot while paused; null while running */
  pausedInfo: PausedSnapshot | null;
  /** Ring and text colour */
  color: string;
  /** Called when the ring is clicked to toggle pause/resume */
  onToggle: () => void;
}

const SIZE = 40;
const RADIUS = 15;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const TICK_MS = 100;
const HOVER_GREY = '#9ca3af';

/** Two rounded bars forming a pause glyph, centred in the ring */
function pauseGlyph(fill: string) {
  return (
    <>
      <rect x={SIZE / 2 - 5} y={SIZE / 2 - 5} width={3.5} height={10} rx={1} fill={fill} />
      <rect x={SIZE / 2 + 1.5} y={SIZE / 2 - 5} width={3.5} height={10} rx={1} fill={fill} />
    </>
  );
}

/** Right-pointing triangle forming a play glyph, centred in the ring */
function playGlyph(fill: string) {
  return (
    <polygon
      points={`${SIZE / 2 - 4},${SIZE / 2 - 5.5} ${SIZE / 2 - 4},${SIZE / 2 + 5.5} ${SIZE / 2 + 6},${SIZE / 2}`}
      fill={fill}
      stroke={fill}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  );
}

/**
 * Clickable countdown ring that depletes clockwise from 12 o'clock as the
 * swap deadline approaches, with the seconds remaining in the centre.
 * Hovering previews the action with a grey glyph (pause while running,
 * play while paused); clicking pauses (the arc freezes in place and a
 * solid pause glyph replaces the number). Clicking again resumes from
 * the frozen remaining time.
 */
export default function CountdownRing({ deadline, totalDuration, pausedInfo, color, onToggle }: CountdownRingProps) {
  const paused = pausedInfo !== null;
  const [now, setNow] = useState(() => Date.now());
  const [hovered, setHovered] = useState(false);

  // Re-sync the clock whenever the deadline moves (swap, reveal, resume) so
  // the displayed remaining time never derives from a stale `now`.
  const [lastDeadline, setLastDeadline] = useState(deadline);
  if (deadline !== lastDeadline) {
    setLastDeadline(deadline);
    setNow(Date.now());
  }

  useEffect(() => {
    if (paused) return;
    const tick = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(tick);
  }, [paused]);

  const remaining = pausedInfo ? pausedInfo.remainingMs : Math.max(0, deadline - now);
  const total = pausedInfo ? pausedInfo.totalMs : totalDuration;
  const fraction = total > 0 ? Math.min(1, remaining / total) : 0;
  const seconds = Math.ceil(remaining / 1000);

  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="absolute top-3 right-3 rounded-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ outlineColor: color }}
      aria-label={paused ? 'Resume countdown' : 'Pause countdown'}
      aria-pressed={paused}
      title={paused ? 'Click to resume' : 'Click to pause'}
    >
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="block">
        {/* Track */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(0, 0, 0, 0.08)"
          strokeWidth={3}
        />
        {/* Depleting arc — stays frozen in place while paused */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - fraction)}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
        {paused ? (
          hovered ? (
            /* Hover while paused: grey play glyph previews the resume action */
            playGlyph(HOVER_GREY)
          ) : (
            /* Paused: solid pause glyph; the circle itself is kept */
            pauseGlyph(color)
          )
        ) : hovered ? (
          /* Hover affordance: grey glyph previews the pause action */
          pauseGlyph(HOVER_GREY)
        ) : (
          <text
            x={SIZE / 2}
            y={SIZE / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="600"
            fill={color}
          >
            {seconds}
          </text>
        )}
      </svg>
    </button>
  );
}
