// VarianceWaterfall — IBCS-compliant hand-rolled waterfall chart.
// Total bars (typically opening/closing) anchor to zero. Variance bars float
// between cumulative positions. Dashed denim connectors tie successive bars
// at the cumulative line. Value labels: above for positive/totals, below for
// negatives. Category labels under the baseline.

import { IBCS } from './CastfordChart';

export interface WaterfallStep {
  label: string;
  value: number;
  type: 'total' | 'favorable' | 'unfavorable';
}

interface VarianceWaterfallProps {
  steps: WaterfallStep[];
  width?: number;
  height?: number;
}

interface BarPosition {
  start: number;
  end: number;
  value: number;
}

function computePositions(steps: WaterfallStep[]): BarPosition[] {
  let cumulative = 0;
  return steps.map((step) => {
    if (step.type === 'total') {
      const pos = { start: 0, end: step.value, value: step.value };
      cumulative = step.value;
      return pos;
    }
    const start = cumulative;
    const end = start + step.value;
    cumulative = end;
    return { start, end, value: step.value };
  });
}

function niceTickStep(range: number, targetTicks = 4): number {
  const rough = range / targetTicks;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rough)));
  const normalized = rough / magnitude;
  let nice: number;
  if (normalized < 1.5) nice = 1;
  else if (normalized < 3) nice = 2;
  else if (normalized < 7) nice = 5;
  else nice = 10;
  return nice * magnitude;
}

export function VarianceWaterfall({
  steps,
  width = 600,
  height = 250,
}: VarianceWaterfallProps) {
  const positions = computePositions(steps);

  // Determine y-axis range with 15% headroom on top.
  const allYs = positions.flatMap((p) => [p.start, p.end]);
  const dataMin = Math.min(0, ...allYs);
  const dataMax = Math.max(...allYs);
  const headroom = (dataMax - dataMin) * 0.15;
  const yMin = dataMin;
  const yMax = dataMax + headroom;

  const padding = { top: 12, right: 20, bottom: 36, left: 44 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const stepW = innerW / steps.length;
  const barW = stepW * 0.62;

  const yScale = (v: number) =>
    padding.top + ((yMax - v) / (yMax - yMin)) * innerH;

  // Generate "nice" gridline values.
  const tickStep = niceTickStep(yMax - yMin);
  const gridValues: number[] = [];
  const tickStart = Math.ceil(yMin / tickStep) * tickStep;
  for (let v = tickStart; v <= yMax; v += tickStep) {
    gridValues.push(Number(v.toFixed(2)));
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-auto"
      role="img"
      aria-label="Variance waterfall — plan to actuals bridge"
    >
      {/* Gridlines + y-axis labels */}
      {gridValues.map((v) => (
        <g key={`grid-${v}`}>
          <line
            x1={padding.left}
            y1={yScale(v)}
            x2={width - padding.right}
            y2={yScale(v)}
            stroke={IBCS.hairline}
            strokeWidth="0.5"
            strokeDasharray={v === 0 ? undefined : '2,3'}
            opacity={v === 0 ? 1 : 0.6}
          />
          <text
            x={padding.left - 8}
            y={yScale(v) + 3}
            textAnchor="end"
            fontFamily="ui-monospace, monospace"
            fontSize="9"
            fill={IBCS.secondary}
          >
            {v.toFixed(0)}
          </text>
        </g>
      ))}

      {/* Bars + connectors + labels */}
      {steps.map((step, i) => {
        const pos = positions[i];
        const barX = padding.left + i * stepW + (stepW - barW) / 2;
        const yTop = yScale(Math.max(pos.start, pos.end));
        const yBot = yScale(Math.min(pos.start, pos.end));
        const barH = Math.max(yBot - yTop, 1);

        const color =
          step.type === 'total'
            ? IBCS.total
            : step.type === 'favorable'
              ? IBCS.favorable
              : IBCS.unfavorable;

        const isPositive = step.value >= 0 || step.type === 'total';
        const labelY = isPositive ? yTop - 6 : yBot + 13;
        const labelText =
          step.type === 'total'
            ? step.value.toFixed(1)
            : (step.value >= 0 ? '+' : '') + step.value.toFixed(1);

        const showConnector = i < steps.length - 1;
        const nextX =
          padding.left + (i + 1) * stepW + (stepW - barW) / 2;

        return (
          <g key={`step-${i}-${step.label}`}>
            {showConnector && (
              <line
                x1={barX + barW}
                y1={yScale(pos.end)}
                x2={nextX}
                y2={yScale(pos.end)}
                stroke={IBCS.secondary}
                strokeWidth="0.5"
                strokeDasharray="2,2"
              />
            )}
            <rect x={barX} y={yTop} width={barW} height={barH} fill={color} />
            <text
              x={barX + barW / 2}
              y={labelY}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="11"
              fontWeight="500"
              fill={color}
            >
              {labelText}
            </text>
            <text
              x={barX + barW / 2}
              y={height - padding.bottom + 18}
              textAnchor="middle"
              fontSize="10"
              fill={IBCS.total}
            >
              {step.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function VarianceWaterfallLegend() {
  return (
    <div className="flex items-center gap-x-5 gap-y-1 flex-wrap">
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-2.5 h-2 bg-[#0A1F3D]" />
        <span>Total (PL / AC)</span>
      </span>
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-2.5 h-2 bg-[#2E7D55]" />
        <span>Favorable variance</span>
      </span>
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-2.5 h-2 bg-[#B5483D]" />
        <span>Unfavorable variance</span>
      </span>
      <span className="ml-auto italic">IBCS notation</span>
    </div>
  );
}
