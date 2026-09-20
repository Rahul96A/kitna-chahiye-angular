export type CityType = 'metro' | 'tier2' | 'tier3';
export type Currency = 'INR' | 'USD';

export interface FinancialProfile {
  currency: Currency;
  age: number;
  city: string;
  cityType: CityType;
  monthlyIncome: number;
  housing: number;
  food: number;
  transport: number;
  lifestyle: number;
  education: number;
  healthcare: number;
  loans: number;
  annualTravel: number;
  savingsRate: number;
  children: number;
  dependentParents: number;
  emergencyMonths: number;
}

export interface FinancialResult {
  essentials: number;
  lifestyle: number;
  debt: number;
  travel: number;
  investing: number;
  enough: number;
  emergencyFund: number;
}