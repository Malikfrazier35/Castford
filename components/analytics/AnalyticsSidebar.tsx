'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  DESTINATIONS,
  GROUP_LABELS,
  GROUP_ORDER,
  getDestinationsByGroup,
} from '@/lib/analytics/destinations';

export function AnalyticsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 border-r border-[#E5E8EE] bg-white">
      <div className="px-5 py-6 border-b border-[#E5E8EE]">
        <Link
          href="/"
          className="font-serif text-[20px] text-[#0A1F3D] -tracking-[0.5px] hover:opacity-80 transition-opacity"
        >
          Castford
        </Link>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#5B7FCC]">
          Analytics
        </div>
      </div>

      <nav className="px-3 py-5">
        {GROUP_ORDER.map((group) => (
          <div key={group} className="mb-5 last:mb-0">
            <div className="px-2 mb-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#5B7FCC]">
              {GROUP_LABELS[group]}
            </div>
            <ul className="space-y-px">
              {getDestinationsByGroup(group).map((dest) => {
                const active = pathname === dest.href;
                return (
                  <li key={dest.id}>
                    <Link
                      href={dest.href}
                      className={`block rounded-sm px-2 py-1.5 text-[13px] transition-colors ${
                        active
                          ? 'bg-[#0A1F3D] text-white'
                          : 'text-[#0A1F3D] hover:bg-[#F0F2F5]'
                      }`}
                    >
                      {dest.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-5 py-4 mt-auto border-t border-[#E5E8EE]">
        <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#5B7FCC]">
          IBCS-aligned
        </div>
        <div className="mt-1 text-[11px] text-[#5B7FCC] leading-relaxed">
          Same chrome, different question. Eight destinations, one operating square.
        </div>
      </div>
    </aside>
  );
}
