 import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FinancialCalculatorService } from '../services/financial-calculator.service';

@Component({
  standalone: true,
  selector: 'app-calculator',
  imports: [FormsModule, RouterLink],
  template: `
  <nav class="calc-nav container">
    <a routerLink="/" class="brand">kitna<span>?</span></a>
    <div class="progress"><i [style.width.%]="progress"></i></div>
    <span class="step">{{ step() + 1 }}/6</span>
  </nav>

  <main class="calc-page container">
    @if (step() === 0) {
      <section class="step-view">
        <span class="eyebrow">01 · ABOUT YOU</span>
        <h1>Let's start with<br><em>you.</em></h1>
        <label>How old are you?</label>
        <div class="big-input"><input type="number" [(ngModel)]="age" (ngModelChange)="updateAge($event)"><span>years</span></div>
        <label>Monthly income</label>
        <div class="big-input"><span>₹</span><input type="number" [(ngModel)]="income" (ngModelChange)="updateIncome($event)"></div>
      </section>
    }

    @if (step() === 1) {
      <section class="step-view">
        <span class="eyebrow">02 · LOCATION</span>
        <h1>Where do you<br><em>live?</em></h1>
        <div class="choice-grid">
          @for (city of cities; track city.name) {
            <button [class.selected]="selectedCity === city.name" (click)="selectCity(city)">
              <b>{{ city.name }}</b><small>{{ city.type }}</small>
            </button>
          }
        </div>
      </section>
    }

    @if (step() === 2) {
      <section class="step-view">
        <span class="eyebrow">03 · HOUSING</span>
        <h1>Where does<br>your money <em>live?</em></h1>
        <label>Monthly housing cost</label>
        <div class="big-input"><span>₹</span><input type="number" [(ngModel)]="housing" (ngModelChange)="updateHousing($event)"></div>
        <div class="hint">Rent, EMI or your realistic monthly housing contribution.</div>
      </section>
    }

    @if (step() === 3) {
      <section class="step-view">
        <span class="eyebrow">04 · FAMILY</span>
        <h1>Who's in<br>your <em>world?</em></h1>
        <div class="counter-row"><span>👶 Children</span><div><button (click)="changeChildren(-1)">−</button><b>{{ children }}</b><button (click)="changeChildren(1)">+</button></div></div>
        <div class="counter-row"><span>👨‍👩‍👧 Dependent parents</span><div><button (click)="changeParents(-1)">−</button><b>{{ parents }}</b><button (click)="changeParents(1)">+</button></div></div>
      </section>
    }

    @if (step() === 4) {
      <section class="step-view">
        <span class="eyebrow">05 · LIFESTYLE</span>
        <h1>How do you<br><em>actually live?</em></h1>
        <label>Monthly lifestyle spending</label>
        <div class="big-input"><span>₹</span><input type="number" [(ngModel)]="lifestyle" (ngModelChange)="updateLifestyle($event)"></div>
        <label>Annual travel</label>
        <div class="big-input"><span>₹</span><input type="number" [(ngModel)]="travel" (ngModelChange)="updateTravel($event)"></div>
      </section>
    }

    @if (step() === 5) {
      <section class="step-view">
        <span class="eyebrow">06 · GOALS</span>
        <h1>Build in some<br><em>future you.</em></h1>
        <label>Savings / investment rate</label>
        <div class="range-value">{{ savings }}%</div>
        <input class="range" type="range" min="0" max="50" step="1" [(ngModel)]="savings" (ngModelChange)="updateSavings($event)">
        <div class="range-labels"><span>0%</span><span>20%</span><span>50%</span></div>
        <div class="result-preview">
          <small>YOUR NUMBER SO FAR</small>
          <strong>{{ money(result().enough) }}</strong>
          <span>/ month</span>
        </div>
      </section>
    }

    <aside class="live-card card">
      <span>LIVE ESTIMATE</span>
      <strong>{{ money(result().enough) }}</strong>
      <small>/ month</small>
      <div class="live-line"><span>Essentials</span><b>{{ money(result().essentials) }}</b></div>
      <div class="live-line"><span>Lifestyle</span><b>{{ money(result().lifestyle) }}</b></div>
      <div class="live-line"><span>Investing</span><b>{{ money(result().investing) }}</b></div>
    </aside>
  </main>

  <div class="bottom-bar">
    <button class="btn btn-ghost" [disabled]="step() === 0" (click)="back()">← Back</button>
    @if (step() < 5) {
      <button class="btn btn-primary" (click)="next()">Continue →</button>
    } @else {
      <button class="btn btn-lime" (click)="showResults()">See my number →</button>
    }
  </div>
  `,
  styles: [`
    .calc-nav { height:80px; display:flex; align-items:center; gap:30px; }
    .brand { font:700 25px "Space Grotesk"; color:inherit; text-decoration:none; }
    .brand span { color:var(--purple); }
    .progress { height:5px; background:#e3e2db; border-radius:99px; flex:1; overflow:hidden; }
    .progress i { height:100%; background:var(--purple); display:block; transition:width .3s; }
    .step { font-size:13px; font-weight:800; }
    .calc-page { min-height:calc(100vh - 80px); display:grid; grid-template-columns:1fr 330px; gap:70px; padding-top:60px; padding-bottom:140px; }
    .step-view { max-width:650px; }
    .eyebrow { color:var(--purple); font-weight:800; letter-spacing:2px; font-size:11px; }
    h1 { font-size:clamp(48px,7vw,78px); letter-spacing:-4px; line-height:.95; margin:20px 0 55px; }
    h1 em { color:var(--purple); font-style:normal; }
    label { display:block; font-weight:800; margin:30px 0 10px; }
    .big-input { display:flex; align-items:center; background:white; border:1px solid var(--line); border-radius:18px; padding:0 20px; max-width:550px; }
    .big-input input { width:100%; border:0; outline:0; padding:20px 12px; font:700 28px "Space Grotesk"; background:transparent; }
    .big-input span { font-weight:800; color:var(--muted); }
    .choice-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
    .choice-grid button { text-align:left; border:1px solid var(--line); background:white; border-radius:18px; padding:22px; min-height:110px; }
    .choice-grid button.selected { border:2px solid var(--purple); background:#f0edff; }
    .choice-grid b,.choice-grid small { display:block; }
    .choice-grid small { color:var(--muted); margin-top:8px; text-transform:capitalize; }
    .counter-row { display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--line); padding:24px 0; font-weight:700; }
    .counter-row div { display:flex; align-items:center; gap:18px; }
    .counter-row button { width:40px; height:40px; border:1px solid var(--line); border-radius:50%; background:white; font-size:20px; }
    .hint { color:var(--muted); margin-top:10px; font-size:13px; }
    .range { width:100%; accent-color:var(--purple); }
    .range-value { font:700 55px "Space Grotesk"; margin:15px 0; }
    .range-labels { display:flex; justify-content:space-between; color:var(--muted); font-size:12px; }
    .result-preview { background:#111; color:#fff; border-radius:24px; padding:25px; margin-top:50px; }
    .result-preview small { opacity:.5; letter-spacing:2px; }
    .result-preview strong { display:block; font:700 43px "Space Grotesk"; margin-top:15px; }
    .result-preview span { opacity:.5; }
    .live-card { padding:25px; align-self:start; position:sticky; top:30px; }
    .live-card > span { font-size:10px; letter-spacing:2px; color:var(--muted); font-weight:800; }
    .live-card > strong { display:inline-block; font:700 34px "Space Grotesk"; margin-top:15px; }
    .live-card > small { color:var(--muted); }
    .live-line { display:flex; justify-content:space-between; padding:14px 0; border-top:1px solid var(--line); margin-top:10px; font-size:13px; }
    .bottom-bar { position:fixed; bottom:0; left:0; right:0; background:rgba(246,245,239,.94); backdrop-filter:blur(15px); border-top:1px solid var(--line); padding:15px max(20px, calc((100% - 1180px)/2)); display:flex; justify-content:space-between; z-index:10; }
    @media(max-width:800px){ .calc-page{grid-template-columns:1fr;padding-top:35px}.live-card{display:none}.choice-grid{grid-template-columns:1fr 1fr}h1{letter-spacing:-3px;margin-bottom:35px}.calc-nav{gap:15px} }
  `]
})
export class CalculatorComponent {
  private readonly calc = inject(FinancialCalculatorService);
  private readonly route = inject(ActivatedRoute);

  step = signal(0);
  age = 25;
  income = 100000;
  housing = 18000;
  children = 0;
  parents = 0;
  lifestyle = 7000;
  travel = 60000;
  savings = 20;
  selectedCity = 'Pune';

  cities = [
    { name: 'Mumbai', type: 'metro', cityType: 'metro' as const },
    { name: 'Delhi', type: 'metro', cityType: 'metro' as const },
    { name: 'Bengaluru', type: 'metro', cityType: 'metro' as const },
    { name: 'Pune', type: 'tier 2', cityType: 'tier2' as const },
    { name: 'Indore', type: 'tier 2', cityType: 'tier2' as const },
    { name: 'Jaipur', type: 'tier 2', cityType: 'tier2' as const }
  ];

  result = computed(() => this.calc.result());
  progress = 16.66;

  constructor() {
    this.route.queryParams.subscribe(q => {
      if (q['age']) { this.age = Number(q['age']); this.calc.update({ age: this.age }); }
      if (q['cityType']) this.calc.update({ cityType: q['cityType'] });
    });
  }

  updateAge(v: number) { this.age = Number(v); this.calc.update({ age: this.age }); }
  updateIncome(v: number) { this.income = Number(v); this.calc.update({ monthlyIncome: this.income }); }
  updateHousing(v: number) { this.housing = Number(v); this.calc.update({ housing: this.housing }); }
  updateLifestyle(v: number) { this.lifestyle = Number(v); this.calc.update({ lifestyle: this.lifestyle }); }
  updateTravel(v: number) { this.travel = Number(v); this.calc.update({ annualTravel: this.travel }); }
  updateSavings(v: number) { this.savings = Number(v); this.calc.update({ savingsRate: this.savings }); }

  selectCity(city: typeof this.cities[number]) {
    this.selectedCity = city.name;
    this.calc.update({ city: city.name, cityType: city.cityType });
  }

  changeChildren(delta: number) {
    this.children = Math.max(0, this.children + delta);
    this.calc.update({ children: this.children, education: this.children * 4500 });
  }

  changeParents(delta: number) {
    this.parents = Math.max(0, this.parents + delta);
    this.calc.update({ dependentParents: this.parents, healthcare: 3000 + this.parents * 6000 });
  }

  next() {
    this.step.update(v => Math.min(5, v + 1));
    this.progress = ((this.step() + 1) / 6) * 100;
  }

  back() {
    this.step.update(v => Math.max(0, v - 1));
    this.progress = ((this.step() + 1) / 6) * 100;
  }

  showResults() {
    alert(`Your estimated number is ${this.money(this.result().enough)} / month`);
  }

  money(value: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  }
}