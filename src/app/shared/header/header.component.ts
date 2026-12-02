import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
  <header class="nav" [class.scrolled]="scrolled">
    <div class="nav-inner">
      <a class="brand" routerLink="/">
        <div class="logo-mark">
          <img src="assets/images/logo/sassySalonLogo.png" alt="Sassy Salon Logo">
        </div>
        <div class="brand-name">
          Sassy Salon
          <span>Professional Home Beauty Services</span>
        </div>
      </a>

      <nav class="links" [class.open]="menuOpen">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen=false">Home</a>
        <a routerLink="/about" routerLinkActive="active" (click)="menuOpen=false">About</a>
        <a routerLink="/services" routerLinkActive="active" (click)="menuOpen=false">Services</a>
        <a routerLink="/gallery" routerLinkActive="active" (click)="menuOpen=false">Gallery</a>
        <a routerLink="/brands" routerLinkActive="active" (click)="menuOpen=false">Brands</a>
        <a routerLink="/faq" routerLinkActive="active" (click)="menuOpen=false">FAQ</a>
        <a routerLink="/contact" routerLinkActive="active" (click)="menuOpen=false">Contact</a>
      </nav>

      <div class="nav-cta">
        <button class="burger" (click)="menuOpen = !menuOpen" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
  `,
  styles: [`
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      background: rgba(255,255,255,.86); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--line);
      box-shadow: none;
      transition: background .35s ease, box-shadow .35s ease, border-color .35s ease;
    }
    .nav.scrolled {
      background: rgba(255,255,255,.97);
      box-shadow: 0 6px 24px rgba(0,0,0,.08);
      border-bottom-color: transparent;
    }
    .nav-inner {
      max-width: 1300px; margin: 0 auto; padding: 12px 28px;
      display: flex; align-items: center; justify-content: space-between; gap: 20px;
      transition: padding .35s ease;
    }
    .nav.scrolled .nav-inner { padding: 8px 28px; }

    .brand { display: flex; align-items: center; gap: 10px; cursor: pointer; }
    .logo-mark{
    width:58px;
    height:58px;

    display:flex;
    align-items:center;
    justify-content:center;

    flex-shrink:0;
}

.logo-mark img{
    width:100%;
    height:100%;
    object-fit:contain;
    display:block;
}  

    .nav.scrolled .logo-mark { width: 38px; height: 38px; }

    .brand-name { font-family: var(--serif); font-size: 1.18rem; color: var(--accent); letter-spacing: .02em; font-weight: 700; line-height: 1; }
    .brand-name span { display: block; font-family: var(--sans); font-size: .58rem; letter-spacing: .28em; color: var(--secondary); font-weight: 600; margin-top: 3px; }

    nav.links { display: flex; align-items: center; gap: 2px; }
    nav.links a { font-size: .86rem; font-weight: 500; padding: 10px 15px; border-radius: 100px; color: var(--text); transition: .25s; }
    nav.links a:hover, nav.links a.active { background: var(--primary); color: var(--accent); }

    .nav-cta { display: flex; align-items: center; gap: 10px; }
    .btn.disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    /* --- Book Appointment button animation --- */
    .book-btn {
      position: relative;
      overflow: hidden;
      isolation: isolate;
      animation: bookPulse 3.2s ease-in-out infinite;
    }

    /* Glossy shine sweeping across the button on a loop */
    .book-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -60%;
      width: 40%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
      transform: skewX(-20deg);
      animation: bookShine 3.2s ease-in-out infinite;
      z-index: 1;
      pointer-events: none;
    }

    .book-btn .cta-text,
    .book-btn > * {
      position: relative;
      z-index: 2;
    }

    @keyframes bookShine {
      0%   { left: -60%; }
      35%  { left: 130%; }
      100% { left: 130%; }
    }

    @keyframes bookPulse {
      0%, 100% { transform: scale(1); box-shadow: 0 4px 14px rgba(0,0,0,.12); }
      50%      { transform: scale(1.035); box-shadow: 0 8px 22px rgba(0,0,0,.18); }
    }

    .book-btn:hover {
      animation-play-state: paused;
      transform: scale(1.06);
    }

    /* Stop all animation/shine when disabled on the Contact page */
    .book-btn.disabled {
      animation: none;
      transform: none;
    }
    .book-btn.disabled::before {
      animation: none;
      content: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .book-btn { animation: none; }
      .book-btn::before { animation: none; content: none; }
    }

    .burger {
      display: none; flex-direction: column; gap: 5px; cursor: pointer;
      background: none; border: none; padding: 6px; z-index: 1001;
    }
    .burger span { width: 24px; height: 2px; background: var(--accent); border-radius: 2px; display: block; }

    @media (max-width: 980px) {
      nav.links {
        display: none; position: absolute; top: 100%; left: 0; right: 0; background: #fff;
        flex-direction: column; align-items: stretch; padding: 12px; border-bottom: 1px solid var(--line);
        box-shadow: var(--shadow);
      }
      nav.links.open { display: flex; }
      nav.links a { padding: 12px 16px; }
      .burger { display: flex; }
      .nav-cta .cta-text { display: none; }
    }
  `],
})
export class HeaderComponent implements OnInit, OnDestroy {
  menuOpen = false;
  scrolled = false;
  isContactPage = false;

  private routerSub?: Subscription;

  constructor(private router: Router) {}

  ngOnInit() {
    this.isContactPage = this.router.url.split('?')[0].startsWith('/contact');

    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.isContactPage = e.urlAfterRedirects.split('?')[0].startsWith('/contact');
      });
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
  }

  onBookClick(event: MouseEvent) {
    if (this.isContactPage) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 10;
  }
}