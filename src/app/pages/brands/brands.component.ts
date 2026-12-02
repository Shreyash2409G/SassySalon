import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BRANDS } from '../../data/brands.data';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="up">Beauty Brands We Trust</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Only Genuine Professional Products</h1>
      <div class="breadcrumb" data-reveal="up" style="transition-delay:.16s"><a routerLink="/">Home</a> / Brands</div>
    </div>
  </div>
  <section class="pad">
    <div class="container">
      <div class="grid grid-3">
        <div
          class="card"
          style="text-align:center"
          *ngFor="let b of brands; let i = index"
          data-reveal="up"
          [style.transition-delay.s]="(i % 3) * 0.1">
          <div class="brand-logo">
            <img
              *ngIf="b.logo"
              [src]="b.logo"
              [alt]="b.name"
              class="brand-logo-img"
              loading="lazy"
              (error)="onLogoError(b)">
            <span *ngIf="!b.logo">{{ b.short }}</span>
          </div>
          <h3>{{ b.name }}</h3>
          <p>{{ b.desc }}</p>
          <div class="brand-used">Used for: {{ b.usedFor }}</div>
          <p style="margin-top:10px;font-size:.82rem;">{{ b.note }}</p>
        </div>
        <div
          class="card"
          style="grid-column:1/-1;text-align:center;background:linear-gradient(135deg,var(--primary),#fff);"
          data-reveal="zoom">
          <h3>Only Genuine Professional Products Are Used</h3>
          <p>Every product at Sassy Salon is sourced directly from authorised distributors — never diluted, never duplicated.</p>
        </div>
      </div>
    </div>
  </section>
  `,
  styles: [`
    /* ============================================================
       SCROLL-REVEAL ENGINE
       Elements carrying [data-reveal] are toggled to their resting
       state by .is-visible, added/removed by IntersectionObserver
       in the component — so the animation replays every time an
       element re-enters the viewport, not just on first scroll.
       ============================================================ */
    [data-reveal] {
      opacity: 0;
      transition: opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1);
      will-change: opacity, transform;
    }
    [data-reveal="down"] { transform: translateY(-26px); }
    [data-reveal="up"] { transform: translateY(28px); }
    [data-reveal="zoom"] { transform: scale(.88); }
    [data-reveal].is-visible { opacity: 1; transform: translateY(0) scale(1); }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
    }

    .brand-logo {
      width: 70px; height: 70px; border-radius: 50%; margin: 0 auto 16px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      display: flex; align-items: center; justify-content: center; color: #fff;
      font-family: var(--serif); font-weight: 700; font-size: 1.3rem;
      overflow: hidden;
    }
    .brand-logo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
    .brand-used { font-size: .78rem; color: var(--secondary); font-weight: 600; margin-top: 10px; }

    /* --- Card lift on hover, matching home page polish --- */
    .card { transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease; }
    .card:hover { transform: translateY(-6px); box-shadow: 0 16px 30px rgba(0,0,0,.09); }
  `],
})
export class BrandsComponent implements AfterViewInit, OnDestroy {
  brands = BRANDS;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  onLogoError(brand: { logo?: string }): void {
    // If the image fails to load, drop back to the initials badge
    // instead of showing a broken image icon.
    brand.logo = undefined;
  }

  ngAfterViewInit(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = this.el.nativeElement.querySelectorAll<HTMLElement>('[data-reveal]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach(target => this.observer!.observe(target));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}