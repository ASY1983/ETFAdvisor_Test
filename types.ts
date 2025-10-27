
export interface Question {
  id: 'timeHorizon' | 'riskTolerance' | 'financialGoals' | 'valuesAlignment' | 'experience';
  text: string;
  options: {
    text: string;
    value: string;
  }[];
}

export interface Answer {
  questionId: string;
  questionText: string;
  answerText: string;
  value: string;
}

export interface UserProfile {
  timeHorizon: string;
  riskTolerance: string;
  financialGoals: string;
  valuesAlignment: string;
  experience: string;
}

export interface PerformanceData {
  etf: { '1Y': number | null; '3Y': number | null; '5Y': number | null; '10Y': number | null; };
  benchmark: { '1Y': number | null; '3Y': number | null; '5Y': number | null; '10Y': number | null; };
}

export interface SimplifiedProposition {
    heading1: string;
    points1: string[];
    heading2: string;
    points2: string[];
}

export interface ETF {
  ticker: string;
  name: string;
  description: string;
  riskProfile: 'Low' | 'Moderate' | 'High' | 'Speculative';
  benchmarkName: string;
  officialLink: string;
  expenseRatio: string;
  domicile: string;
  simplifiedProposition: SimplifiedProposition;
  performance: PerformanceData;
}