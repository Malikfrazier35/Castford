// Shared types across the analytics module.

export type VarianceDirection = 'favorable' | 'unfavorable' | 'neutral';

export interface KPIDelta {
  text: string;
  direction: VarianceDirection;
}

export interface KPIData {
  label: string;
  value: string;
  sublabel?: string;
  delta?: KPIDelta;
}

export interface AIAction {
  label: string;
  primary?: boolean;
  href?: string;
}

export interface AIData {
  insights: string[];
  actions?: AIAction[];
}

export interface IBCSMessage {
  headline: string;
  body: string;
}

// IBCS scenario notation — applied to every chart for consistency.
// Reference: International Business Communication Standards.
export type IBCSScenario = 'AC' | 'PL' | 'BU' | 'FC' | 'PY';

export const IBCS_SCENARIO_DESCRIPTION: Record<IBCSScenario, string> = {
  AC: 'Actuals',
  PL: 'Plan',
  BU: 'Budget',
  FC: 'Forecast',
  PY: 'Prior year',
};
