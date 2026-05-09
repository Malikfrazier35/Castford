// Sample data for the Variance destination.
// Replaces the `useVarianceData()` hook once the Supabase reconciliation-brain
// edge function is wired up. Same shape; swap source.

import type { WaterfallStep } from '@/components/charts/VarianceWaterfall';
import type { KPIData, AIData, IBCSMessage } from '@/lib/analytics/types';

export interface VarianceDestinationData {
  steps: WaterfallStep[];
  message: IBCSMessage;
  kpis: KPIData[];
  ai: AIData;
}

export const sampleVarianceData: VarianceDestinationData = {
  steps: [
    { label: 'PL', value: 24.0, type: 'total' },
    { label: 'Volume', value: 3.2, type: 'favorable' },
    { label: 'Mix', value: -1.8, type: 'unfavorable' },
    { label: 'Pricing', value: 1.4, type: 'favorable' },
    { label: 'OpEx', value: -0.6, type: 'unfavorable' },
    { label: 'FX', value: -0.2, type: 'unfavorable' },
    { label: 'AC', value: 26.0, type: 'total' },
  ],
  message: {
    headline: 'Q4 net income $26.0M vs plan $24.0M, +$2.0M favorable.',
    body: 'Volume drove +$3.2M of upside, partly offset by mix compression (−$1.8M) and EMEA OpEx (−$0.6M).',
  },
  kpis: [
    {
      label: 'NI · Q4 ACTUAL',
      value: '$26.0M',
      delta: { text: '+$2.0M vs PL', direction: 'favorable' },
    },
    {
      label: 'PLAN',
      value: '$24.0M',
      delta: { text: '8.3% beat', direction: 'favorable' },
    },
    {
      label: 'PRIOR YEAR',
      value: '$22.0M',
      delta: { text: '+18% YoY', direction: 'favorable' },
    },
    {
      label: 'TTM RUN-RATE',
      value: '$98.4M',
      delta: { text: '+12% YoY', direction: 'favorable' },
    },
  ],
  ai: {
    insights: [
      'Volume gain concentrated in mid-market — Pro Pack attach lifted ARPA 22% YoY.',
      'Mix headwind likely to persist Q1 unless enterprise renewals close on schedule.',
    ],
    actions: [
      { label: 'Drill into mix', primary: true },
      { label: 'Brief CFO' },
    ],
  },
};
