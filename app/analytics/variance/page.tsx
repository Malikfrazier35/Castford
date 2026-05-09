import { DestinationShell } from '@/components/analytics/DestinationShell';
import { KPIStrip } from '@/components/analytics/KPIStrip';
import { FilterChip, FilterChipBar } from '@/components/analytics/FilterChipBar';
import { AICommentary } from '@/components/analytics/AICommentary';
import { CastfordChart } from '@/components/charts/CastfordChart';
import {
  VarianceWaterfall,
  VarianceWaterfallLegend,
} from '@/components/charts/VarianceWaterfall';
import { sampleVarianceData } from '@/lib/analytics/sample-variance-data';

export const metadata = {
  title: 'Variance · Analytics · Castford',
};

export default function VariancePage() {
  const { steps, message, kpis, ai } = sampleVarianceData;

  return (
    <DestinationShell
      breadcrumb="CASTFORD / ANALYTICS / VARIANCE"
      title="Variance vs plan"
      message={
        <>
          <span className="font-medium not-italic">{message.headline}</span>{' '}
          {message.body}
        </>
      }
      filters={
        <FilterChipBar meta="$M USD">
          <FilterChip label="Q4 2026" active />
          <FilterChip label="All segments" />
          <FilterChip label="Net income" />
        </FilterChipBar>
      }
      kpis={<KPIStrip kpis={kpis} />}
      chart={
        <CastfordChart
          title="Q4 net income bridge: PL → AC"
          unit="$M"
          legend={<VarianceWaterfallLegend />}
        >
          <VarianceWaterfall steps={steps} />
        </CastfordChart>
      }
      ai={<AICommentary insights={ai.insights} actions={ai.actions} />}
    />
  );
}
