import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-floating-buttons',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="floating" *ngIf="isVisible">
    <a
      href="https://wa.me/+919930731407" class="fab fab-wa" target="_blank" rel="noopener" title="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>
    <a class="fab fab-call" href="tel:+919930731407" title="Call Now">📞</a>
  </div>
  `,
  styles: [`
    .floating {
      position: fixed; right: 22px; bottom: 24px; z-index: 999;
      display: flex; flex-direction: column; gap: 12px;
    }

    .fab {
      width: 56px; height: 56px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 12px 30px rgba(0,0,0,.2);
      font-size: 1.4rem; color: #fff; cursor: pointer;
      text-decoration: none;
      opacity: 0;
      transform: scale(0) translateY(20px);
      animation: fabEnter .5s cubic-bezier(.34,1.56,.64,1) forwards;
      transition: transform .3s ease, box-shadow .3s ease;
    }

    .fab:hover {
      transform: scale(1.12) !important;
      box-shadow: 0 16px 34px rgba(0,0,0,.28);
    }

    /* Stagger entrance: WhatsApp first, then Call */
    .fab-wa { animation-delay: .15s; }
    .fab-call { animation-delay: .35s; }

    @keyframes fabEnter {
      0%   { opacity: 0; transform: scale(0) translateY(20px); }
      70%  { opacity: 1; transform: scale(1.08) translateY(0); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }

    /* Idle pulsing ring, starts once entrance finishes */
    .fab::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      box-shadow: 0 0 0 0 currentColor;
      opacity: 0;
      animation: fabPulse 2.6s ease-out infinite;
    }
    .fab-wa::after { animation-delay: 1s; }
    .fab-call::after { animation-delay: 2.3s; }

    @keyframes fabPulse {
      0%   { box-shadow: 0 0 0 0 currentColor; opacity: .45; }
      70%  { box-shadow: 0 0 0 16px currentColor; opacity: 0; }
      100% { box-shadow: 0 0 0 16px currentColor; opacity: 0; }
    }

    /* Gentle idle bob so the buttons feel alive without being distracting */
    .fab-wa, .fab-call {
      animation-name: fabEnter, fabBob;
      animation-duration: .5s, 2.8s;
      animation-timing-function: cubic-bezier(.34,1.56,.64,1), ease-in-out;
      animation-iteration-count: 1, infinite;
      animation-fill-mode: forwards, none;
    }
    .fab-wa { animation-delay: .15s, 1.3s; }
    .fab-call { animation-delay: .35s, 1.6s; }

    @keyframes fabBob {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-5px); }
    }

    @media (prefers-reduced-motion: reduce) {
      .fab { animation: none !important; opacity: 1; transform: none; }
      .fab::after { animation: none; content: none; }
    }

    .fab-wa {
      position: relative;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #25D366;
      color: #25D366;
    }
    .fab-wa i {
      font-size: 34px;
      color: #fff;
      position: relative;
      z-index: 1;
    }

    .fab-call {
      position: relative;
      background: var(--accent);
      color: var(--accent); /* drives the ::after pulse ring color via currentColor */
    }
  `],
})
export class FloatingButtonsComponent implements OnInit, OnDestroy {
  isVisible = false;
  private sub?: Subscription;

  // Floating buttons appear only on these top-level pages
  private allowedPaths = ['/', '/about', '/gallery', '/brands', '/faq'];

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateVisibility(this.router.url);
    this.sub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => this.updateVisibility((e as NavigationEnd).urlAfterRedirects));
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  private updateVisibility(url: string) {
    const path = url.split('?')[0].split('#')[0];
    this.isVisible = this.allowedPaths.some(
      (allowed) => path === allowed || path.startsWith(allowed + '/')
    );
  }
}