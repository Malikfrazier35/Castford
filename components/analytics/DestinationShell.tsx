// DestinationShell — the consistent chrome around every /analytics page.
//
// Order on every destination is the same (this is the IBCS principle in action):
//   1. Breadcrumb (mono, denim caps)
//   2. Title (serif, ink navy)
//   3. IBCS message (italic serif on cream, gold border)
//   4. Filter chips (one active in ink navy, others outlined)
//   5. KPI strip (4 cards, mono labels + serif values + variance pin)
//   6. Hero chart container (white card, hairline border)
//   7. AI commentary panel (cream/gold bg, italic serif, action chips)

import type { ReactNode } from 'react';

interface DestinationShellProps {
  breadcrumb: string;
  title: string;
  message: ReactNode;
  filters?: ReactNode;
  kpis?: ReactNode;
  chart: ReactNode;
  ai?: ReactNode;
}

export function DestinationShell({
  breadcrumb,
  title,
  message,
  filters,
  kpis,
  chart,
  ai,
}: DestinationShellProps) {
  return (
    <div className="space-y-5">
      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5B7FCC]">
        {breadcrumb}
      </div>

      <h1 className="font-serif text-[26px] font-medium text-[#0A1F3D] -tracking-[0.5px] leading-tight">
        {title}
      </h1>

      <div className="rounded border border-[#C4884A]/40 bg-[#FFF8EE] px-4 py-3">
        <p className="font-serif italic text-[14px] text-[#0A1F3D] leading-relaxed">
          {message}
        </p>
      </div>

      {filters && <div>{filters}</div>}

      {kpis && (
        <div className="grid grid-cols-4 gap-3">{kpis}</div>
      )}

      <div className="rounded border border-[#E5E8EE] bg-white p-4">
        {chart}
      </div>

      {ai && (
        <div className="rounded border border-[#C4884A]/40 bg-[#FFFAF3] px-4 py-3">
          {ai}
        </div>
      )}
    </div>
  );
}
