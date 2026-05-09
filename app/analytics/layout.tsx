import type { ReactNode } from 'react';
import { AnalyticsSidebar } from '@/components/analytics/AnalyticsSidebar';

export const metadata = {
  title: 'Analytics · Castford',
  description: 'IBCS-aligned analytics for FP&A teams',
};

export default function AnalyticsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white">
      <AnalyticsSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-8 py-8">{children}</div>
      </main>
    </div>
  );
}
