// ComingSoonShell — placeholder for destinations that haven't been built yet.
// Renders the full DestinationShell chrome so the navigation feels complete,
// with a soft "Coming soon" panel where the chart would go.

import { DestinationShell } from './DestinationShell';
import { getDestinationById, type DestinationId } from '@/lib/analytics/destinations';

interface ComingSoonShellProps {
  id: DestinationId;
}

export function ComingSoonShell({ id }: ComingSoonShellProps) {
  const dest = getDestinationById(id);
  if (!dest) return null;

  return (
    <DestinationShell
      breadcrumb={`CASTFORD / ANALYTICS / ${dest.label.toUpperCase()}`}
      title={dest.label}
      message={
        <>
          <span className="font-medium not-italic">{dest.question}</span> This destination
          is scaffolded; hero chart and live data wiring are next on the build queue.
        </>
      }
      chart={
        <div className="flex items-center justify-center py-20 text-[#5B7FCC]">
          <div className="text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] mb-2">
              Hero chart pending
            </div>
            <div className="font-serif italic text-[14px] text-[#0A1F3D]">
              Same shell, different question.
            </div>
          </div>
        </div>
      }
    />
  );
}
