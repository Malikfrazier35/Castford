import type { KPIData } from '@/lib/analytics/types';

const DELTA_COLORS = {
  favorable: '#2E7D55',
  unfavorable: '#B5483D',
  neutral: '#5B7FCC',
} as const;

export function KPICard({ label, value, sublabel, delta }: KPIData) {
  const color = delta ? DELTA_COLORS[delta.direction] : '#5B7FCC';

  return (
    <div className="rounded border border-[#E5E8EE] bg-[#FAFBFC] px-3 pt-3 pb-3">
      <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#5B7FCC]">
        {label}
      </div>
      <div className="mt-2 font-serif text-[22px] font-medium text-[#0A1F3D] leading-none">
        {value}
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px]" style={{ color }}>
        {delta && (
          <>
            {delta.direction !== 'neutral' && (
              <span
                className="inline-block w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: color }}
              />
            )}
            <span>{delta.text}</span>
          </>
        )}
        {!delta && sublabel && <span className="text-[#5B7FCC]">{sublabel}</span>}
      </div>
    </div>
  );
}

interface KPIStripProps {
  kpis: KPIData[];
}

export function KPIStrip({ kpis }: KPIStripProps) {
  return (
    <>
      {kpis.map((kpi) => (
        <KPICard key={kpi.label} {...kpi} />
      ))}
    </>
  );
}
