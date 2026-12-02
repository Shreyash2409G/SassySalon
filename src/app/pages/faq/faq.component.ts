import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface FaqItem { q: string; a: string; }
interface FaqCategory { icon: string; title: string; items: FaqItem[]; }

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="down">FAQ</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Frequently Asked Questions</h1>
      <div class="breadcrumb" data-reveal="up" style="transition-delay:.16s"><a routerLink="/">Home</a> / FAQ</div>
    </div>
  </div>
  <section class="pad">
    <div class="container faq-container" style="max-width:760px;">
      <ng-container *ngFor="let cat of categories; let ci = index">
        <div class="faq-cat-head" data-reveal="up">
          <span class="faq-cat-icon">{{ cat.icon }}</span>
          <h3 class="faq-cat-title">{{ cat.title }}</h3>
        </div>
        <div class="faq-item" *ngFor="let item of cat.items; let ii = index"
             data-reveal="up" [style.transition-delay.ms]="(ii % 5) * 60"
             [class.open]="isOpen(ci, ii)" (click)="toggle(ci, ii)">
          <div class="faq-q">{{ item.q }}<span class="plus">+</span></div>
          <div class="faq-a"><p>{{ item.a }}</p></div>
        </div>
      </ng-container>

      <div class="faq-more" data-reveal="up">
        <p>Still have a question we haven't covered?</p>
        <a class="btn btn-wa" href="https://wa.me/919930731407?text=Hi%20Sassy%20Salon%2C%20I%20have%20a%20question." target="_blank" rel="noopener">Ask on WhatsApp</a>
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
    [data-reveal="zoom"] { transform: scale(.88); }
    [data-reveal].is-visible { opacity: 1; transform: translateY(0) scale(1); }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
    }

    .faq-container { padding-top: 10px; }

    .faq-cat-head {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 44px 0 16px;
    }
    .faq-cat-head:first-child { margin-top: 0; }
    .faq-cat-icon {
      width: 38px; height: 38px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem;
      background: linear-gradient(135deg, color-mix(in srgb, var(--primary) 22%, white), color-mix(in srgb, var(--accent) 16%, white));
      flex-shrink: 0;
    }
    .faq-cat-title { margin: 0; font-size: 1.15rem; }

    .faq-item { transition: box-shadow .35s ease, transform .35s ease; }
    .faq-item:hover { transform: translateX(2px); }

    .faq-more {
      text-align: center;
      margin-top: 48px;
      padding: 30px 24px;
      border-radius: 20px;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      border: 1px solid rgba(0,0,0,.04);
    }
    .faq-more p { color: #666; margin-bottom: 16px; }

    @media (max-width: 640px) {
      .faq-cat-head { margin: 34px 0 12px; gap: 10px; }
      .faq-cat-icon { width: 32px; height: 32px; font-size: .95rem; }
      .faq-cat-title { font-size: 1.02rem; }
    }
  `],
})
export class FaqComponent implements AfterViewInit, OnDestroy {
  // Trimmed to the questions clients actually ask most — booking, home
  // service, pricing/hygiene basics, and bridal essentials. Detailed
  // technical questions (patch tests, keratin-on-color specifics, wax
  // types, etc.) were dropped; those are better handled live during a
  // real consultation than pre-empted on a static FAQ page.
  categories: FaqCategory[] = [
    {
      icon: '📅',
      title: 'Appointments & Booking',
      items: [
        { q: 'How do I book an appointment?', a: 'Use our Book Appointment page, WhatsApp us, or call directly at +91 99307 31407.' },
        { q: 'How far in advance should I book?', a: 'We recommend booking at least a day ahead, especially on weekends and for bridal or party packages.' },
        { q: 'Can I reschedule or cancel my appointment?', a: 'Yes, message us on WhatsApp or call us — we appreciate as much notice as possible so we can adjust our schedule.' },
        { q: 'Can I book multiple services in one appointment?', a: 'Yes — you can combine hair, skin, waxing and nail services in a single visit. Just mention everything while booking.' },
      ],
    },
    {
      icon: '🏠',
      title: 'Home Service',
      items: [
        { q: 'Is home service available every day?', a: 'Yes, home service is available all seven days between 10 AM and 8 PM.' },
        { q: 'Which areas do you cover?', a: 'We currently serve Panvel and the nearby surrounding areas. Message us your location and we will confirm if it falls within our service zone.' },
        { q: 'Is there an extra charge for home service?', a: 'A nominal convenience charge may apply depending on your location and the services booked, shared with you before confirming the appointment.' },
        { q: 'What should I prepare for a home visit?', a: 'Just a clean, well-lit space — our team brings all professional tools and products.' },
      ],
    },
    {
      icon: '💰',
      title: 'Pricing & Payment',
      items: [
        { q: 'Are prices fixed?', a: 'Prices shown are starting estimates and may vary based on hair length, skin condition or product used. Final pricing is confirmed before the service begins.' },
        { q: 'What payment methods are accepted?', a: 'Cash and UPI payments are accepted at the salon and for home service visits.' },
        { q: 'Is there a cancellation fee?', a: 'Currently there is no cancellation fee, but we request advance notice so we can accommodate other clients.' },
      ],
    },
    {
      icon: '🧴',
      title: 'Products & Hygiene',
      items: [
        { q: 'Are the products used genuine?', a: 'Yes, we only use certified professional brands like L\'Oréal Professionnel, Wella Professional, Matrix, O3+ and more, sourced from authorised distributors.' },
        { q: 'Do you use sanitised tools?', a: 'Yes, hygiene is a priority — tools are sanitised before every appointment and single-use items are used wherever applicable.' },
      ],
    },
    {
      icon: '💍',
      title: 'Bridal',
      items: [
        { q: 'Which bridal package should I choose?', a: 'Book a free bridal consultation and Savita Gaurav will recommend the right package for you.' },
        { q: 'How far in advance should I book bridal services?', a: 'We recommend booking your bridal package at least 3–4 weeks in advance, especially during wedding season.' },
        { q: 'Can you travel to the wedding venue?', a: 'Yes, our team provides on-location bridal services at your home, banquet hall or resort venue.' },
      ],
    },
  ];

  openKey: string | null = null;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  isOpen(ci: number, ii: number): boolean {
    return this.openKey === `${ci}-${ii}`;
  }

  toggle(ci: number, ii: number) {
    const key = `${ci}-${ii}`;
    this.openKey = this.openKey === key ? null : key;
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