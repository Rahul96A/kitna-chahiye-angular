import { Injectable, computed, signal } from '@angular/core';
import { FinancialProfile, FinancialResult } from '../models/financial-profile';

@Injectable({ providedIn: 'root' })
export class FinancialCalculatorService {
  readonly profile = signal<FinancialProfile>({
    currency: 'INR',
    age: 25,
    city: 'Pune',
    cityType: 'tier2',
    monthlyIncome: 100000,
    housing: 18000,
    food: 9000,
    transport: 5000,
    lifestyle: 7000,
    education: 0,
    healthcare: 3000,
    loans: 7500,
    annualTravel: 60000,
    savingsRate: 20,
    children: 0,
    dependentParents: 0,
    emergencyMonths: 3
  });

  readonly result = computed<FinancialResult>(() => {
    const p = this.profile();
    const cityMultiplier = this.cityMultiplier(p.cityType);
    const essentials = Math.round(
      (p.housing + p.food + p.transport + p.education + p.healthcare) * cityMultiplier
    );
    const lifestyle = Math.round(p.lifestyle * cityMultiplier);
    const debt = p.loans;
    const travel = Math.round(p.annualTravel / 12);
    const base = essentials + lifestyle + debt + travel;
    const investing = Math.round(base * (p.savingsRate / 100));
    const enough = base + investing;
    const emergencyFund = essentials * p.emergencyMonths;

    return { essentials, lifestyle, debt, travel, investing, enough, emergencyFund };
  });

  update(patch: Partial<FinancialProfile>): void {
    this.profile.update(current => ({ ...current, ...patch }));
  }

  private cityMultiplier(type: FinancialProfile['cityType']): number {
    return type === 'metro' ? 1 : type === 'tier2' ? 0.82 : 0.68;
  }
}