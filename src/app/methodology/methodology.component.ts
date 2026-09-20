import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-methodology',
  imports: [RouterLink],
  template: `
  <nav class="container nav"><a routerLink="/" class="brand">kitna<span>?</span></a><a routerLink="/calculator" class="btn btn-primary">Calculate →</a></nav>
  <main class="container page">
    <span class="eyebrow">METHODOLOGY</span>
    <h1>How we build<br><em>your number.</em></h1>
    <p class="lead">The calculator combines essential expenses, lifestyle choices, obligations, travel and a chosen savings rate into an illustrative monthly target.</p>
    <div class="method-grid">
      @for (item of items; track item.title) {
        <article class="card"><span>{{ item.icon }}</span><h2>{{ item.title }}</h2><p>{{ item.text }}</p></article>
      }
    </div>
    <div class="notice">This is an illustrative planning model, not financial advice or a guaranteed income requirement.</div>
  </main>
  `,
  styles: [`
    .nav{height:80px;display:flex;align-items:center;justify-content:space-between}.brand{font:700 25px "Space Grotesk";color:inherit;text-decoration:none}.brand span{color:var(--purple)}
    .page{padding:80px 0}.eyebrow{font-size:11px;font-weight:800;letter-spacing:2px;color:var(--purple)}h1{font-size:clamp(55px,8vw,90px);letter-spacing:-5px;line-height:.9;margin:20px 0}.page h1 em{color:var(--purple);font-style:normal}.lead{font-size:20px;color:var(--muted);max-width:680px;line-height:1.6;margin-bottom:55px}.method-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.method-grid article{padding:30px}.method-grid article>span{font-size:30px}.method-grid h2{margin:25px 0 10px}.method-grid p{color:var(--muted);line-height:1.6}.notice{margin-top:25px;padding:22px;border-radius:18px;background:#111;color:white}@media(max-width:700px){.method-grid{grid-template-columns:1fr}}
  `]
})
export class MethodologyComponent {
  items = [
    { icon: '🏠', title: 'Essentials', text: 'Housing, food, transport, education and healthcare form the core monthly expense base.' },
    { icon: '✨', title: 'Lifestyle', text: 'Comfort and discretionary spending are represented separately so you can see what lifestyle costs.' },
    { icon: '💳', title: 'Obligations', text: 'Existing loans and recurring commitments are included in the monthly picture.' },
    { icon: '✈️', title: 'Travel', text: 'Annual travel is converted into a monthly allocation for planning purposes.' },
    { icon: '📈', title: 'Investing', text: 'Your selected savings rate is added to the estimated monthly requirement.' },
    { icon: '🛟', title: 'Emergency fund', text: 'The model also estimates a cash buffer based on your selected number of months.' }
  ];
}