import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-landing',
  template: `
  <nav class="nav container">
    <div class="brand">kitna<span>?</span></div>
    <div class="nav-links">
      <a href="#story">Why this?</a>
      <a href="#scenarios">Scenarios</a>
      <a routerLink="/methodology">Methodology</a>
    </div>
    <button class="currency">₹ INR⌄</button>
  </nav>

  <main>
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="pill">✦ Personal finance, without the boring bits</div>
          <h1>How much money do you <em>actually</em> need?</h1>
          <p class="hero-copy">
            Not your neighbour's salary. Not your college friend's package.
            Your number depends on your life.
          </p>
          <button class="btn btn-primary" (click)="start()">Calculate my number <span>→</span></button>
          <div class="micro">2 min · Free · No signup required</div>
        </div>

        <div class="hero-number">
          <div class="floating-card one">🏠 Housing <strong>₹18k</strong></div>
          <div class="floating-card two">✈️ Travel <strong>₹5k</strong></div>
          <div class="number-card">
            <span>YOUR ESTIMATED NUMBER</span>
            <strong>₹1,42,000</strong>
            <small>/ month</small>
            <div class="mini-bars"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>
    </section>

    <section id="story" class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">THE REAL QUESTION</span>
          <h2>Same salary.<br><span>Completely different lives.</span></h2>
        </div>
        <div class="families">
          <article class="family card">
            <div class="family-top"><span>FAMILY A</span><b>₹1.5L</b></div>
            <div class="family-row"><span>🏠 Own home</span><b>₹0 rent</b></div>
            <div class="family-row"><span>📈 Investing</span><b>₹30k</b></div>
            <div class="family-row"><span>🚗 Car</span><b>5 years old</b></div>
            <div class="family-result">More room to save.</div>
          </article>
          <article class="family card dark">
            <div class="family-top"><span>FAMILY B</span><b>₹1.5L</b></div>
            <div class="family-row"><span>🏠 Home EMI</span><b>₹55k</b></div>
            <div class="family-row"><span>🚗 Car + driver</span><b>₹25k</b></div>
            <div class="family-row"><span>📈 Investing</span><b>Almost zero</b></div>
            <div class="family-result">More income ≠ more wealth.</div>
          </article>
        </div>
      </div>
    </section>

    <section id="scenarios" class="section scenarios">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">START WITH A SCENARIO</span>
          <h2>Different lives.<br>Different numbers.</h2>
        </div>
        <div class="scenario-grid">
          <button class="scenario card" (click)="start(25, 'tier2')">
            <span class="emoji">🏍️</span><b>25 · Single</b><small>Tier 2 · PG · Two wheeler</small><strong>₹30k–₹50k</strong>
          </button>
          <button class="scenario card" (click)="start(35, 'tier2')">
            <span class="emoji">👨‍👩‍👧</span><b>35 · Family</b><small>2 children · Rent · Parents</small><strong>₹1.2L–₹1.8L</strong>
          </button>
          <button class="scenario card" (click)="start(40, 'metro')">
            <span class="emoji">🏙️</span><b>40 · Metro family</b><small>EMI · Education · Car</small><strong>₹2L+</strong>
          </button>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="container">
        <span class="eyebrow">YOUR TURN</span>
        <h2>You don't need to know<br>what everyone else earns.</h2>
        <p>You need to know your number.</p>
        <button class="btn btn-lime" (click)="start()">Find my number →</button>
      </div>
    </section>
  </main>

  <footer class="container footer">
    <b>kitna?</b>
    <span>Educational planning tool · Not financial advice</span>
  </footer>
  `,
  styles: [`
    .nav { height: 76px; display:flex; align-items:center; justify-content:space-between; }
    .brand { font:700 25px "Space Grotesk"; letter-spacing:-1px; }
    .brand span { color:#7257ff; }
    .nav-links { display:flex; gap:30px; }
    .nav-links a { color:inherit; text-decoration:none; font-size:14px; font-weight:600; }
    .currency { border:1px solid var(--line); background:white; padding:9px 13px; border-radius:10px; font-weight:700; }
    .hero { padding:70px 0 110px; overflow:hidden; }
    .hero-grid { display:grid; grid-template-columns:1.05fr .95fr; align-items:center; gap:60px; }
    .hero h1 { font-size:clamp(54px,7vw,88px); line-height:.94; letter-spacing:-5px; margin:24px 0; max-width:760px; }
    .hero h1 em { font-style:normal; color:var(--purple); }
    .hero-copy { color:var(--muted); font-size:19px; line-height:1.6; max-width:560px; margin-bottom:28px; }
    .micro { margin-top:13px; color:var(--muted); font-size:12px; }
    .hero-number { position:relative; min-height:430px; display:grid; place-items:center; }
    .number-card { width:min(390px,90%); background:#101010; color:#fff; border-radius:35px; padding:42px; transform:rotate(3deg); box-shadow:30px 35px 70px rgba(0,0,0,.2); }
    .number-card span { font-size:11px; letter-spacing:2px; opacity:.55; }
    .number-card strong { display:block; font:700 clamp(42px,5vw,65px) "Space Grotesk"; letter-spacing:-3px; margin-top:30px; }
    .number-card small { opacity:.5; }
    .floating-card { position:absolute; background:#fff; border:1px solid var(--line); border-radius:17px; padding:14px 17px; box-shadow:var(--shadow); z-index:2; }
    .floating-card strong { display:block; font-size:18px; margin-top:4px; }
    .floating-card.one { top:30px; left:0; transform:rotate(-5deg); }
    .floating-card.two { right:0; bottom:40px; transform:rotate(5deg); }
    .mini-bars { display:flex; align-items:end; gap:7px; height:45px; margin-top:30px; }
    .mini-bars i { display:block; width:25px; border-radius:7px; background:var(--lime); }
    .mini-bars i:nth-child(1){height:20px}.mini-bars i:nth-child(2){height:30px}.mini-bars i:nth-child(3){height:25px}.mini-bars i:nth-child(4){height:39px}.mini-bars i:nth-child(5){height:45px}
    .section-head { margin-bottom:40px; }
    .section-head.center { text-align:center; }
    .eyebrow { font-size:11px; font-weight:800; letter-spacing:2px; color:var(--purple); }
    .section h2 { font-size:clamp(42px,6vw,70px); letter-spacing:-3px; line-height:.98; margin-top:15px; }
    .section h2 span { color:var(--muted); }
    .families { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
    .family { padding:30px; }
    .family.dark { background:#111; color:#fff; border-color:#111; }
    .family-top,.family-row { display:flex; justify-content:space-between; align-items:center; padding:17px 0; border-bottom:1px solid var(--line); }
    .dark .family-row { border-color:#333; }
    .family-top { border:0; font-size:13px; }
    .family-top b { font-size:30px; font-family:"Space Grotesk"; }
    .family-result { margin-top:25px; font-weight:800; font-size:20px; }
    .scenario-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
    .scenario { text-align:left; padding:28px; border:1px solid var(--line); }
    .scenario:hover { transform:translateY(-4px); }
    .scenario .emoji { font-size:35px; display:block; margin-bottom:25px; }
    .scenario b,.scenario small,.scenario strong { display:block; }
    .scenario small { color:var(--muted); margin:8px 0 25px; }
    .scenario strong { font:700 28px "Space Grotesk"; }
    .final-cta { background:#111; color:white; padding:110px 0; text-align:center; }
    .final-cta h2 { font-size:clamp(45px,6vw,75px); line-height:.95; letter-spacing:-3px; margin:20px 0; }
    .final-cta p { color:#aaa; font-size:18px; margin-bottom:30px; }
    .footer { min-height:90px; display:flex; align-items:center; justify-content:space-between; font-size:13px; color:var(--muted); }
    @media(max-width:800px){
      .nav-links { display:none; }
      .hero-grid,.families,.scenario-grid { grid-template-columns:1fr; }
      .hero { padding-top:35px; }
      .hero h1 { letter-spacing:-3px; }
      .hero-number { min-height:360px; }
      .floating-card.one { left:4%; }
      .floating-card.two { right:3%; }
      .section { padding:70px 0; }
      .footer { flex-direction:column; justify-content:center; gap:10px; }
    }
  `]
})
export class LandingComponent {
  private readonly router = inject(Router);

  start(age = 25, cityType: 'metro' | 'tier2' | 'tier3' = 'tier2'): void {
    this.router.navigate(['/calculator'], { queryParams: { age, cityType } });
  }
}