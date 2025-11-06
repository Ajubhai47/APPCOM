export interface Student {
  id: string;
  name: string;
  exam: string;
  timeElapsed?: string;
  riskScore?: number;
  status?: 'active' | 'flagged' | 'high-risk' | 'offline';
}