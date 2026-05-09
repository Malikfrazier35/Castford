// Castford analytics destinations — sidebar IA + group taxonomy.
// Each destination answers a single analytical question with a single hero chart.
// Groups map to the operating-square framing: P&L health, capital efficiency,
// capital & people, narrative & cadence.

export type DestinationId =
  | 'variance'
  | 'scenarios'
  | 'drivers'
  | 'unit-economics'
  | 'cash-runway'
  | 'workforce'
  | 'cohorts'
  | 'reports';

export type DestinationGroup = 'pnl' | 'efficiency' | 'capital' | 'narrative';

export interface Destination {
  id: DestinationId;
  label: string;
  href: string;
  question: string;
  group: DestinationGroup;
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'variance',
    label: 'Variance',
    href: '/analytics/variance',
    question: 'How are we tracking vs plan?',
    group: 'pnl',
  },
  {
    id: 'scenarios',
    label: 'Scenarios',
    href: '/analytics/scenarios',
    question: 'What range of outcomes are we facing?',
    group: 'pnl',
  },
  {
    id: 'drivers',
    label: 'Drivers',
    href: '/analytics/drivers',
    question: 'Which levers move the outcome most?',
    group: 'efficiency',
  },
  {
    id: 'unit-economics',
    label: 'Unit economics',
    href: '/analytics/unit-economics',
    question: 'Are we running the business well?',
    group: 'efficiency',
  },
  {
    id: 'cash-runway',
    label: 'Cash & runway',
    href: '/analytics/cash-runway',
    question: 'How long can we keep going?',
    group: 'capital',
  },
  {
    id: 'workforce',
    label: 'Workforce',
    href: '/analytics/workforce',
    question: 'Are we staffed for the plan?',
    group: 'capital',
  },
  {
    id: 'cohorts',
    label: 'Cohorts',
    href: '/analytics/cohorts',
    question: 'How is retention evolving?',
    group: 'narrative',
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/analytics/reports',
    question: 'Where are the formal outputs?',
    group: 'narrative',
  },
];

export const GROUP_LABELS: Record<DestinationGroup, string> = {
  pnl: 'P&L health',
  efficiency: 'Capital efficiency',
  capital: 'Capital & people',
  narrative: 'Narrative & cadence',
};

export const GROUP_ORDER: DestinationGroup[] = ['pnl', 'efficiency', 'capital', 'narrative'];

export function getDestinationById(id: DestinationId): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}

export function getDestinationsByGroup(group: DestinationGroup): Destination[] {
  return DESTINATIONS.filter((d) => d.group === group);
}
