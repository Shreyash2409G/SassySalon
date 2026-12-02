import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="down">Contact Us</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Let's Get You Booked In</h1>
      <div class="breadcrumb" data-reveal="up" style="transition-delay:.16s"><a routerLink="/">Home</a> / Contact</div>
    </div>
  </div>

  <section class="pad">
    <div class="container grid grid-2 contact-grid">

      <div class="card premium-card contact-card" data-reveal="up">
        <div class="eyebrow" data-reveal="up">Reach Us</div>
        <h2 data-reveal="down" style="transition-delay:.06s">Sassy Salon</h2>
        <ul class="info-list">
          <li data-reveal="up" style="transition-delay:.04s"><div class="ic">👤</div><div><strong>Owner</strong><span>Savita Gaurav</span></div></li>
          <li data-reveal="up" style="transition-delay:.08s"><div class="ic">📞</div><div><strong>Phone</strong><span><a href="tel:+919930731407">+91 99307 31407</a></span></div></li>
          <li data-reveal="up" style="transition-delay:.12s"><div class="ic">✉️</div><div><strong>Email</strong><span><a href="mailto:savitagurav14&#64;gmail.com">savitagurav14&#64;gmail.com</a></span></div></li>
          <li data-reveal="up" style="transition-delay:.16s"><div class="ic ic-instagram"><i class="fa-brands fa-instagram"></i></div><div><strong>Instagram</strong><span><a href="https://www.instagram.com/sassy_salon07" target="_blank" rel="noopener">&#64;sassy_salon07</a></span></div></li>
          <li data-reveal="up" style="transition-delay:.2s"><div class="ic ic-whatsapp"><i class="fa-brands fa-whatsapp"></i></div><div><strong>WhatsApp</strong><span><a href="https://wa.me/919930731407" target="_blank" rel="noopener">+91 99307 31407</a></span></div></li>
          <li data-reveal="up" style="transition-delay:.24s"><div class="ic">🕒</div><div><strong>Working Hours</strong><span>10:00 AM – 8:00 PM, Every Day</span></div></li>
          <li data-reveal="up" style="transition-delay:.28s"><div class="ic">🏠</div><div><strong>Home Service</strong><span>Available all days</span></div></li>
          <li data-reveal="up" style="transition-delay:.32s"><div class="ic">🚨</div><div><strong>Emergency Booking</strong><span>Available on request</span></div></li>
        </ul>
      </div>

      <div class="quick-card" data-reveal="zoom" style="transition-delay:.1s">
        <div class="quick-glow"></div>
        <div class="quick-badge">✨</div>
        <h3>Ready When You Are</h3>
        <p>Message us on WhatsApp for the fastest response, or call directly to lock in your slot.</p>
        <div class="quick-actions">
          <a class="btn btn-wa" href="https://wa.me/919930731407" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp Us</a>
          <a class="btn btn-outline" href="tel:+919930731407">📞 Call Now</a>
        </div>
        <div class="quick-stats">
          <div><strong>10AM–8PM</strong><span>Every Day</span></div>
          <div><strong>All Days</strong><span>Home Service</span></div>
          <div><strong>Panvel</strong><span>&amp; Nearby Areas</span></div>
        </div>
      </div>

    </div>
  </section>
  `,
  styles: [`
    /* ============================================================
       SCROLL-REVEAL ENGINE (shared pattern — see other pages)
       Toggled on/off via IntersectionObserver in the component, so
       it replays every time an element re-enters the viewport
       rather than firing only once.
       ============================================================ */
    [data-reveal] {
      opacity: 0;
      transition: opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1);
      will-change: opacity, transform;
    }
    [data-reveal="down"] { transform: translateY(-26px); }
    [data-reveal="up"] { transform: translateY(28px); }
    [data-reveal="zoom"] { transform: scale(.9); }
    [data-reveal].is-visible { opacity: 1; transform: translateY(0) scale(1); }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
    }

    .contact-grid {
      align-items: stretch;
      gap: clamp(24px, 4vw, 44px);
    }
    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; }
    }

    /* --- Info card: reuses the premium-card look used on About/Services --- */
    .premium-card {
      border-radius: 22px;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      box-shadow: 0 4px 18px rgba(0,0,0,.06);
      border: 1px solid rgba(0,0,0,.04);
      padding: 40px 36px;
    }
    .contact-card .eyebrow { margin-bottom: 6px; }
    .contact-card h2 { margin-bottom: 26px; }

    .info-list { list-style: none; margin: 0; padding: 0; }
    .info-list li {
      display: flex; gap: 14px; align-items: flex-start; margin-bottom: 20px;
      transition: transform .3s cubic-bezier(.2,.8,.2,1);
    }
    .info-list li:hover { transform: translateX(4px); }
    .info-list li:last-child { margin-bottom: 0; }
    .info-list .ic {
      width: 44px; height: 44px; border-radius: 12px; background: var(--primary);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1.1rem;
    }
    .info-list .ic-instagram {
      background: linear-gradient(135deg, #833ab4, #fd1d1d 55%, #fcb045);
      color: #fff; font-size: 1.25rem; border-radius: 12px;
    }
    .info-list .ic-whatsapp {
      background: #25D366; color: #fff; font-size: 1.25rem; border-radius: 12px;
    }
    .info-list strong { display: block; color: var(--accent); font-size: .92rem; }
    .info-list span { font-size: .88rem; color: #666; }

    /* --- Quick-connect card: the visual anchor of the page --- */
    .quick-card {
      position: relative;
      overflow: hidden;
      border-radius: 22px;
      padding: 40px 36px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      background: linear-gradient(165deg, #fff7fa 0%, #fdf3e8 100%);
      border: 1px solid rgba(0,0,0,.04);
      box-shadow: 0 20px 44px rgba(0,0,0,.08);
    }
    .quick-glow {
      position: absolute;
      inset: -20%;
      background:
        radial-gradient(circle at 85% 10%, rgba(255,120,160,.28), transparent 55%),
        radial-gradient(circle at 10% 90%, rgba(212,175,55,.2), transparent 55%);
      filter: blur(30px);
      z-index: 0;
      pointer-events: none;
    }
    .quick-badge {
      position: relative; z-index: 1;
      width: 54px; height: 54px; border-radius: 16px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem; margin-bottom: 16px;
      background: rgba(255,255,255,.75);
      box-shadow: 0 8px 18px rgba(0,0,0,.08);
    }
    .quick-card h3 { position: relative; z-index: 1; font-size: 1.5rem; margin-bottom: 10px; }
    .quick-card p { position: relative; z-index: 1; color: #666; line-height: 1.65; margin-bottom: 26px; max-width: 420px; }
    .quick-actions { position: relative; z-index: 1; display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 30px; }
    .quick-actions .btn { transition: transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease; }
    .quick-actions .btn:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(0,0,0,.14); }
    .btn-wa i { margin-right: 6px; }

    .quick-stats {
      position: relative; z-index: 1;
      display: flex; gap: 28px; flex-wrap: wrap;
      padding-top: 24px;
      border-top: 1px solid rgba(0,0,0,.06);
    }
    .quick-stats div strong { font-family: var(--serif); font-size: 1.15rem; color: var(--accent); display: block; }
    .quick-stats div span { font-size: .72rem; color: #888; text-transform: uppercase; letter-spacing: .08em; }

    @media (max-width: 640px) {
      .premium-card, .quick-card { padding: 30px 24px; }
      .quick-stats { gap: 20px; }
    }
  `],
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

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
          // Toggle on every crossing (not just the first) so the
          // animation replays each time the element re-enters view.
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