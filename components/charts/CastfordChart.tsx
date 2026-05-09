// CastfordChart — the IBCS-enforcing chart wrapper.
// Every chart on /analytics renders inside this component. It guarantees
// consistent title/unit placement, color tokens, and legend treatment.
//
// IBCS reference: International Business Communication Standards (becoming ISO 24896).
// Same things look the same: AC always solid, FC always dashed, favorable always green,
// unfavorable always red, totals always ink navy.

import type { ReactNode } from 'react';

// IBCS color tokens — the only palette /analytics charts may use.
export const IBCS = {
  total: '#0A1F3D',         // ink navy: totals, anchors, AC
  favorable: '#2E7D55',     // green: favorable variance, upside
  unfavorable: '#B5483D',   // red: unfavorable variance, downside
  secondary: '#5B7FCC',     // denim: axis labels, secondary text
  ai: '#C4884A',            // gold: AI/copilot accents, today markers
  aiDeep: '#A67333',        // aged gold: copilot label
  surface: '#FFFFFF',       // white canvas
  surfaceAlt: '#FAFBFC',    // KPI card background
  hairline: '#E5E8EE',      // border hairlines
  message: '#FFF8EE',       // IBCS message strip background
  aiPanel: '#FFFAF3',       // AI commentary panel background
  // Single-hue navy ramp for heatmaps and intensity encoding.
  ramp: ['#A4B6D0', '#7A93BC', '#5070A1', '#324871', '#1E3357', '#0A1F3D'],
} as const;

// IBCS scenario stroke conventions — applied via dasharray.
export const IBCS_STROKE = {
  AC: { dasharray: undefined, width: 2 },         // solid
  PL: { dasharray: '1,3', width: 1.5 },           // dotted
  FC: { dasharray: '4,3', width: 1.5 },           // dashed
  PY: { dasharray: undefined, width: 1, opacity: 0.5 }, // solid faded
} as const;

interface CastfordChartProps {
  title: string;
  unit?: string;
  legend?: ReactNode;
  children: ReactNode;
}

export function CastfordChart({ title, unit, legend, children }: CastfordChartProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-serif text-[13px] font-medium text-[#0A1F3D]">
          {title}
        </h2>
        {unit && (
          <span className="font-mono text-[10px] text-[#5B7FCC]">{unit}</span>
        )}
      </div>
      <div className="w-full">{children}</div>
      {legend && (
        <div className="mt-3 pt-3 border-t border-[#E5E8EE] text-[9px] text-[#5B7FCC]">
          {legend}
        </div>
      )}
    </div>
  );
}
