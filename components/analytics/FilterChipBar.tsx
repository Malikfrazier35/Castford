import type { ReactNode } from 'react';

interface FilterChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function FilterChip({ label, active = false, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 h-[26px] text-[11px] font-medium transition-colors ${
        active
          ? 'bg-[#0A1F3D] text-white'
          : 'border border-[#0A1F3D]/40 bg-white text-[#0A1F3D] hover:bg-[#F0F2F5]'
      }`}
    >
      {label}
    </button>
  );
}

interface FilterChipBarProps {
  children: ReactNode;
  meta?: string;
}

export function FilterChipBar({ children, meta }: FilterChipBarProps) {
  return (
    <div className="flex items-center gap-2">
      {children}
      {meta && (
        <span className="ml-auto font-mono text-[10px] tracking-wider text-[#5B7FCC]">
          {meta}
        </span>
      )}
    </div>
  );
}
