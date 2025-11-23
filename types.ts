
export interface User {
  id: string;
  name: string;
  email: string;
  companyName: string;
  udyamId?: string;
}

export enum AlertType {
  DEMAND = 'DEMAND',
  SUPPLY = 'SUPPLY',
  REGULATORY = 'REGULATORY',
  OPPORTUNITY = 'OPPORTUNITY'
}

export interface MarketAlert {
  id: string;
  title: string;
  description: string;
  type: AlertType;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  source: string; // e.g., "News API", "Government Portal"
  hsnCode?: string;
  industry?: string;
  location?: string;
}

export interface TrendData {
  date: string;
  value: number;
  category: string;
}

export interface Insight {
  title: string;
  content: string;
  confidence: number;
  reasoning: string; // Explainable AI component
}
