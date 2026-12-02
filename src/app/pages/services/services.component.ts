import { AfterViewChecked, AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SERVICE_CATEGORIES, ServiceCategory, ServiceItem } from '../../data/services.data';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="down">Our Services</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Premium Beauty, Category by Category</h1>
      <div class="breadcrumb" data-reveal="down" style="transition-delay:.16s"><a routerLink="/">Home</a> / Services</div>
      <div class="search-row" data-reveal="up" style="transition-delay:.24s">
        <span class="search-icon" aria-hidden="true">🔍</span>
        <input type="text" [(ngModel)]="query" placeholder="Search a service, e.g. Hydrafacial">
        <button *ngIf="query" type="button" class="search-clear" (click)="query=''" aria-label="Clear search">✕</button>
      </div>
    </div>
  </div>

  <div class="cat-nav">
    <div class="cat-nav-inner">
      <div *ngFor="let cat of categories" class="cat-chip" [ngClass]="'cat-' + cat.key"
           [class.active]="!query && activeCat === cat.key"
           (click)="jumpTo(cat.key)">{{ cat.icon }} {{ cat.label }}</div>
    </div>
  </div>

  <div class="container svc-container">
    <ng-container *ngFor="let cat of categories">
      <section class="service-cat" [id]="'cat-' + cat.key" [ngClass]="'cat-' + cat.key" *ngIf="filteredItems(cat).length">
        <div class="cat-head" data-reveal="up">
          <span class="cat-icon-badge">{{ cat.icon }}</span>
          <div class="cat-head-text">
            <h3>{{ cat.label }} Services</h3>
            <p class="cat-desc">{{ cat.desc }}</p>
          </div>
        </div>
        <div class="svc-list">
          <div class="card svc-row" *ngFor="let item of filteredItems(cat); let i = index"
               data-reveal="up" [style.transition-delay.ms]="(i % 6) * 70">
            <div class="svc-row-icon" [ngSwitch]="cat.key">

              <!-- Hair: snipping scissors -->
              <svg *ngSwitchCase="'hair'" class="anim-icon icon-snip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="6" cy="6.2" r="2.1"/>
                <circle cx="6" cy="17.8" r="2.1"/>
                <line x1="7.7" y1="7.7" x2="19.5" y2="18.5"/>
                <line x1="7.7" y1="16.3" x2="19.5" y2="5.5"/>
              </svg>

              <!-- Skin & Facial: glowing sparkle -->
              <svg *ngSwitchCase="'skin'" class="anim-icon icon-pulse" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"/>
              </svg>

              <!-- Makeup: shimmering lips -->
              <svg *ngSwitchCase="'makeup'" class="anim-icon icon-shimmer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 10c2-3 5-3 6.5-1C11 7 13 7 14.5 9C16 7 19 7 21 10c-1 3-4 6-9 6s-8-3-9-6Z"/>
                <path d="M6 11.5c2 1.5 4 2 6 2s4-.5 6-2" opacity=".55"/>
              </svg>

              <!-- Waxing: floating honey drop -->
              <svg *ngSwitchCase="'waxing'" class="anim-icon icon-float" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c3.5 4.8 6 8.4 6 11.6A6 6 0 1 1 6 13.6C6 10.4 8.5 6.8 12 2Z"/>
              </svg>

              <!-- Nails: shimmering polish bottle -->
              <svg *ngSwitchCase="'nails'" class="anim-icon icon-shimmer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <rect x="8" y="9" width="8" height="11" rx="2"/>
                <path d="M10 9V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2v3"/>
                <line x1="8" y1="13.5" x2="16" y2="13.5" opacity=".5"/>
              </svg>

              <!-- Body Care: swaying leaf -->
              <svg *ngSwitchCase="'body'" class="anim-icon icon-sway" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 4C10 4 4 10 4 18c8 0 14-6 14-14Z"/>
                <path d="M6 18c3-4 6-7 12-12" opacity=".6"/>
              </svg>

              <!-- Fallback -->
              <svg *ngSwitchDefault class="anim-icon icon-pulse" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"/>
              </svg>

            </div>
            <div class="svc-row-info">
              <h3>{{ item.name }}</h3>
              <p>{{ item.desc }}</p>
            </div>
            <div class="svc-row-btns">
              <a class="btn btn-primary btn-sm" routerLink="/appointment">Book Appointment</a>
              <a class="btn btn-wa btn-sm" [href]="waLink(item.name)" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </ng-container>

    <div *ngIf="query && !anyResults()" class="no-results" data-reveal="zoom">
      <span class="no-results-icon">✂️</span>
      <h3>No services matched &ldquo;{{ query }}&rdquo;</h3>
      <p>Try a different search term, or message us directly &mdash; we likely offer it.</p>
      <a class="btn btn-outline btn-sm" [href]="waLink(query)" target="_blank" rel="noopener">Ask on WhatsApp</a>
    </div>

    <section class="pad faq-section">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">FAQ</div>
        <h2 data-reveal="down">Services, Answered</h2>
      </div>
      <div class="faq-wrap">
        <div class="faq-item" data-reveal="up" [class.open]="openFaq === 0" (click)="toggleFaq(0)">
          <div class="faq-q">Do I need to book in advance?<span class="plus">+</span></div>
          <div class="faq-a"><p>We recommend booking at least a day ahead, especially on weekends and for bridal or party packages.</p></div>
        </div>
        <div class="faq-item" data-reveal="up" style="transition-delay:.08s" [class.open]="openFaq === 1" (click)="toggleFaq(1)">
          <div class="faq-q">Can services be combined into one visit?<span class="plus">+</span></div>
          <div class="faq-a"><p>Yes — many clients combine hair, skin and nail services in a single appointment. Mention this while booking.</p></div>
        </div>
        <div class="faq-item" data-reveal="up" style="transition-delay:.16s" [class.open]="openFaq === 2" (click)="toggleFaq(2)">
          <div class="faq-q">Are prices fixed?<span class="plus">+</span></div>
          <div class="faq-a"><p>Prices shown are starting estimates and may vary based on hair length, skin condition or product used. Final pricing is confirmed before the service begins.</p></div>
        </div>
      </div>
    </section>
  </div>
  `,
  styles: [`
    /* ============================================================
       SCROLL-REVEAL ENGINE (shared pattern — see AboutComponent)
       ============================================================ */
    [data-reveal] {
      opacity: 0;
      transition: opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1);
      will-change: opacity, transform;
    }
    [data-reveal="down"] { transform: translateY(-26px); }
    [data-reveal="up"] { transform: translateY(28px); }
    [data-reveal="zoom"] { transform: scale(.86); }
    [data-reveal].is-visible { opacity: 1; transform: translateY(0) scale(1); }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
    }

    /* ---------- Base / desktop-first defaults ---------- */
    .svc-container { padding-top: 40px; }

    /* --- Search bar: icon + clear button, softer premium field --- */
    .search-row {
      position: relative;
      max-width: 480px; margin: 34px auto 0; width: 100%; box-sizing: border-box;
    }
    .search-row input {
      width: 100%; padding: 15px 44px; border-radius: 100px; border: 1px solid var(--line);
      font-family: var(--sans); font-size: .92rem; outline: none;
      background: #fff;
      transition: border-color .25s ease, box-shadow .25s ease, transform .25s ease;
      box-sizing: border-box;
    }
    .search-row input:focus { border-color: var(--accent); box-shadow: 0 0 0 4px rgba(139,94,131,.1); transform: translateY(-1px); }
    .search-icon {
      position: absolute; left: 18px; top: 50%; transform: translateY(-50%);
      font-size: .9rem; opacity: .55; pointer-events: none;
    }
    .search-clear {
      position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
      width: 26px; height: 26px; border-radius: 50%; border: none;
      background: rgba(0,0,0,.06); color: #666; font-size: .72rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background .25s ease, transform .25s ease;
    }
    .search-clear:hover { background: rgba(0,0,0,.12); transform: translateY(-50%) scale(1.08); }

    /* --- Category nav: sticky pill bar with per-category active color --- */
    .cat-nav {
      position: sticky; top: 78px; z-index: 50; background: rgba(255,255,255,.94); backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--line); padding: 14px 0;
      overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: thin;
    }
    .cat-nav-inner {
      display: flex; gap: 10px; max-width: 1200px; margin: 0 auto; padding: 0 28px;
      width: max-content; min-width: 100%; box-sizing: border-box;
    }
    .cat-chip {
      flex-shrink: 0; white-space: nowrap; cursor: pointer;
      padding: 9px 16px; border-radius: 100px; font-size: .88rem; font-weight: 600;
      background: #fff; border: 1px solid var(--line); color: #666;
      transition: transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease, background-color .3s ease, color .3s ease, border-color .3s ease;
    }
    .cat-chip:hover { transform: translateY(-2px); box-shadow: 0 8px 18px rgba(0,0,0,.08); border-color: transparent; }
    .cat-chip.active {
      background: var(--cat-color, var(--accent));
      border-color: transparent;
      color: #fff;
      box-shadow: 0 10px 22px var(--cat-color-soft, rgba(139,94,131,.28));
    }

    /* --- Per-category accent palette, applied via [ngClass]="'cat-' + key" --- */
    .cat-hair   { --cat-color: #ff4d88; --cat-color-soft: rgba(255,77,136,.22); }
    .cat-skin   { --cat-color: #d4af37; --cat-color-soft: rgba(212,175,55,.22); }
    .cat-makeup { --cat-color: #c2185b; --cat-color-soft: rgba(194,24,91,.22); }
    .cat-waxing { --cat-color: #e08a2b; --cat-color-soft: rgba(224,138,43,.22); }
    .cat-nails  { --cat-color: #a86bb0; --cat-color-soft: rgba(168,107,176,.22); }
    .cat-body   { --cat-color: #3fa07a; --cat-color-soft: rgba(63,160,122,.22); }

    /* --- Category section header: icon badge + title/desc --- */
    .service-cat { padding: 60px 0 10px; scroll-margin-top: 140px; }
    .cat-head { display: flex; align-items: flex-start; gap: 18px; margin-bottom: 32px; }
    .cat-icon-badge {
      flex-shrink: 0;
      width: 54px; height: 54px; border-radius: 16px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem;
      background: var(--cat-color-soft);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--cat-color) 30%, transparent);
    }
    .cat-head-text { padding-top: 2px; }
    .service-cat h3 { font-size: 1.7rem; margin-bottom: 6px; }
    .service-cat .cat-desc { color: #777; margin: 0; max-width: 600px; }

    /* --- No-results state: a small card instead of bare text --- */
    .no-results {
      text-align: center; padding: 52px 24px; margin: 20px 0;
      border-radius: 20px;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      border: 1px solid rgba(0,0,0,.04);
    }
    .no-results-icon { font-size: 2rem; display: block; margin-bottom: 10px; }
    .no-results h3 { font-size: 1.15rem; margin-bottom: 6px; }
    .no-results p { color: #777; margin: 0 0 20px; }

    /* --- Services listed in a row --- */
    .svc-list { display: flex; flex-direction: column; gap: 16px; }

    /* Reset properties the global .card class may set (min-height / fixed
       height / justify-content: space-between) so this component controls
       its own layout regardless of screen size. */
    .svc-row {
      display: flex !important;
      flex-direction: row;
      align-items: center;
      gap: 22px;
      padding: 20px 26px;
      flex-wrap: wrap;
      height: auto !important;
      min-height: 0 !important;
      justify-content: flex-start !important;
      box-sizing: border-box;
      width: 100%;
      border-radius: 20px;
      border: 1px solid rgba(0,0,0,.04);
      border-left: 3px solid transparent;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease, border-color .4s ease;
    }
    .svc-row:hover {
      transform: translateY(-5px);
      box-shadow: 0 18px 36px rgba(0,0,0,.09);
      border-left-color: var(--cat-color, var(--accent));
    }
    .svc-row-icon {
      flex-shrink: 0; width: 56px; height: 56px; border-radius: 50%;
      background: linear-gradient(135deg, var(--cat-color-soft, var(--primary)), #fff 70%);
      display: flex; align-items: center; justify-content: center;
      color: var(--cat-color, var(--accent));
      transition: transform .4s cubic-bezier(.34,1.56,.64,1);
    }
    .svc-row:hover .svc-row-icon { transform: scale(1.1) rotate(-4deg); }
    .svc-row-icon .anim-icon { width: 26px; height: 26px; }

    /* NOTE: flex-basis 260px here only makes sense while .svc-row is a ROW
       (basis applies along width). Once .svc-row switches to a COLUMN below
       900px, this same basis would apply to HEIGHT instead and stretch the
       info block tall — that's overridden explicitly in the media query. */
    .svc-row-info { flex: 1 1 260px; min-width: 180px; }
    .svc-row-info h3 { font-size: 1.05rem; margin-bottom: 4px; }
    .svc-row-info p { color: #777; font-size: .9rem; margin: 0; }
    .svc-row-btns { display: flex; gap: 10px; flex-wrap: wrap; flex-shrink: 0; margin-left: auto; }
    .svc-row-btns .btn { white-space: nowrap; transition: transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease; }
    .svc-row-btns .btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,.12); }

    .faq-section { padding-top: 80px; }
    .faq-wrap { max-width: 720px; margin: 0 auto; width: 100%; box-sizing: border-box; }
    .faq-item { transition: box-shadow .35s ease, transform .35s ease; }
    .faq-item:hover { transform: translateX(2px); }

    /* --- Animated service icons --- */
    @keyframes iconSnip {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-16deg); }
    }
    .icon-snip { transform-origin: 6px 12px; animation: iconSnip 1.6s ease-in-out infinite; }

    @keyframes iconPulse {
      0%, 100% { transform: scale(1); opacity: .85; }
      50% { transform: scale(1.18); opacity: 1; }
    }
    .icon-pulse { transform-origin: center; animation: iconPulse 1.8s ease-in-out infinite; }

    @keyframes iconShimmer {
      0%, 100% { opacity: .75; filter: brightness(1); }
      50% { opacity: 1; filter: brightness(1.35); }
    }
    .icon-shimmer { animation: iconShimmer 1.7s ease-in-out infinite; }

    @keyframes iconFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    .icon-float { animation: iconFloat 2.2s ease-in-out infinite; }

    @keyframes iconSway {
      0%, 100% { transform: rotate(-6deg); }
      50% { transform: rotate(6deg); }
    }
    .icon-sway { transform-origin: bottom left; animation: iconSway 2.6s ease-in-out infinite; }

    @media (prefers-reduced-motion: reduce) {
      .icon-snip, .icon-pulse, .icon-shimmer, .icon-float, .icon-sway { animation: none; }
    }

    /* ---------- Large desktop / wide screens ---------- */
    @media (min-width: 1440px) {
      .cat-nav-inner { padding: 0 40px; }
    }

    /* ---------- Small laptops / large tablets ---------- */
    @media (max-width: 1024px) {
      .service-cat h3 { font-size: 1.5rem; }
      .svc-row { padding: 18px 20px; gap: 18px; }
    }

    /* ---------- Tablets & mobile: stack the row into a column ---------- */
    @media (max-width: 900px) {
      .cat-nav { top: 66px; }
      .search-row { max-width: 100%; }
      .cat-nav-inner { padding: 0 20px; }
      .service-cat { padding: 48px 0 8px; scroll-margin-top: 120px; }

      .cat-head { gap: 14px; margin-bottom: 24px; }
      .cat-icon-badge { width: 46px; height: 46px; font-size: 1.3rem; border-radius: 14px; }

      .svc-row { flex-direction: column; align-items: flex-start; }

      /* Fix: cancel the 260px flex-basis so it can't stretch this block's
         HEIGHT once the main axis flips to vertical. */
      .svc-row-info { flex: 0 1 auto; width: 100%; min-width: 0; }

      .svc-row-btns { width: 100%; margin-left: 0; }
      .svc-row-btns .btn { flex: 1; text-align: center; }
    }

    /* ---------- Mobile (large) ---------- */
    @media (max-width: 640px) {
      .svc-row { padding: 18px; gap: 14px; }
      .service-cat h3 { font-size: 1.3rem; }
      .service-cat .cat-desc { font-size: .92rem; }
      .cat-chip { font-size: .82rem; padding: 8px 14px; }
      .faq-section { padding-top: 56px; }
    }

    /* ---------- Small mobile ---------- */
    @media (max-width: 420px) {
      .cat-head { gap: 10px; }
      .cat-icon-badge { width: 40px; height: 40px; font-size: 1.1rem; border-radius: 12px; }
      .svc-row-icon { width: 46px; height: 46px; }
      .svc-row-icon .anim-icon { width: 22px; height: 22px; }
      .svc-row-info h3 { font-size: .98rem; }
      .svc-row-info p { font-size: .85rem; }

      .search-row input { padding: 13px 40px; font-size: .88rem; }
      .search-icon { left: 15px; }
      .cat-nav-inner { gap: 8px; padding: 0 14px; }
      .cat-chip { font-size: .78rem; padding: 7px 12px; }

      .service-cat h3 { font-size: 1.15rem; }
    }
  `],
})
export class ServicesComponent implements AfterViewInit, AfterViewChecked, OnDestroy {
  categories = SERVICE_CATEGORIES;
  query = '';
  activeCat = this.categories[0].key;
  openFaq: number | null = null;

  private observer?: IntersectionObserver;
  private bound = new WeakSet<Element>();
  private reducedMotion = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reducedMotion && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting)),
        { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
      );
    }
    this.bindRevealTargets();
  }

  // Re-binds any newly-rendered [data-reveal] elements — needed because the
  // service list and FAQ items can be filtered/re-created after init.
  ngAfterViewChecked(): void {
    this.bindRevealTargets();
  }

  private bindRevealTargets(): void {
    const targets = this.el.nativeElement.querySelectorAll<HTMLElement>('[data-reveal]');
    targets.forEach((target) => {
      if (this.bound.has(target)) return;
      this.bound.add(target);
      if (this.reducedMotion || !this.observer) {
        target.classList.add('is-visible');
      } else {
        this.observer.observe(target);
      }
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  filteredItems(cat: ServiceCategory): ServiceItem[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return cat.items;
    return cat.items.filter((i) => i.name.toLowerCase().includes(q));
  }

  anyResults(): boolean {
    return this.categories.some((c) => this.filteredItems(c).length > 0);
  }

  jumpTo(key: string) {
    this.activeCat = key;
    document.getElementById('cat-' + key)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleFaq(i: number) {
    this.openFaq = this.openFaq === i ? null : i;
  }

  waLink(serviceName: string): string {
    const msg = encodeURIComponent(`Hello, I'd like to book: ${serviceName}`);
    return `https://wa.me/919930731407?text=${msg}`;
  }
}