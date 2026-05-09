import type { AIData } from '@/lib/analytics/types';

export function AICommentary({ insights, actions = [] }: AIData) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#C4884A] text-white text-[10px] font-medium">
          AI
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A67333] font-medium">
          Castford Copilot
        </span>
      </div>

      <div className="space-y-1">
        {insights.map((insight, i) => (
          <p
            key={i}
            className="font-serif italic text-[12px] text-[#0A1F3D] leading-relaxed"
          >
            {insight}
          </p>
        ))}
      </div>

      {actions.length > 0 && (
        <div className="flex justify-end gap-2 mt-3">
          {actions.map((action, i) => (
            <button
              key={i}
              type="button"
              className={`rounded-full px-3 h-[20px] text-[10px] font-medium transition-colors ${
                action.primary
                  ? 'bg-[#0A1F3D] text-white hover:bg-[#0A1F3D]/90'
                  : 'border border-[#0A1F3D]/40 bg-white text-[#0A1F3D] hover:bg-[#F0F2F5]'
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
