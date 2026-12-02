import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="down">About Sassy Salon</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Meet the Woman Behind the Glow</h1>
      <div class="breadcrumb" data-reveal="down" style="transition-delay:.16s"><a routerLink="/">Home</a> / About Us</div>
    </div>
  </div>

  <section class="pad intro-section">
    <div class="container grid grid-2 intro-grid">
      <div>
        <div class="eyebrow intro-eyebrow" data-reveal="up">Meet Savita Gurav</div>
        <h2 class="intro-heading" data-reveal="down" style="transition-delay:.06s">15+ Years of Dedicated Craft</h2>

        <p class="lead-text" data-reveal="up" style="transition-delay:.12s">
          Sassy Salon brings <strong class="accent-text">premium beauty services</strong> directly to your doorstep in Panvel and nearby areas.
        </p>

        <p data-reveal="up" style="transition-delay:.2s">
          Led by <strong class="accent-text">Savita Gurav</strong>, a highly experienced beauty professional with over <strong class="accent-text">15 years of expertise</strong>, Sassy Salon offers a complete range of services &mdash; hair care, skincare, makeup, waxing, nail care  .
        </p>

        <p data-reveal="up" style="transition-delay:.28s">
          Every service is tailored to your individual needs, using only <strong class="accent-text">genuine, high-quality professional products</strong> for a luxurious salon experience in the comfort of your home.
        </p>

        <p data-reveal="up" style="transition-delay:.36s">
          Today, Sassy Salon is trusted across Panvel for its warm hospitality, hygienic practices, and Savita's personal attention to every service &mdash; ensuring a premium experience for every client.
        </p>
      </div>

      <div class="portrait-wrap" data-reveal="zoom">
        <div class="portrait-glow"></div>
        <img
          class="portrait-img"
          src="assets/images/team/savita-gurav.png"
          alt="Savita Gurav, Founder of Sassy Salon">
        <div class="portrait-badge">
          <strong>Savita Gurav</strong>
          <span>Founder &amp; Hair-Skin Specialist</span>
        </div>
        <div class="seal-badge" title="Certified Professional">
          <span class="seal-icon">🎓</span>
          <span class="seal-text">Certified<br>Pro</span>
        </div>
      </div>
    </div>
  </section>

  <section class="pad tag-cream">
    <div class="container grid grid-2">
      <div class="card premium-card" data-reveal="up">
        <div class="icon-badge">🎯</div>
        <h3>Our Mission</h3>
        <p>To make every client feel <strong class="accent-text">confident and cared for</strong> through honest, high-quality beauty services &mdash; at the salon or at home.</p>
      </div>
      <div class="card premium-card" data-reveal="up" style="transition-delay:.1s">
        <div class="icon-badge">🌟</div>
        <h3>Our Vision</h3>
        <p>To be <strong class="accent-text">Panvel's most trusted name</strong> in beauty &amp; bridal care, known for consistency, hygiene and genuine products.</p>
      </div>
    </div>
  </section>

  <section class="pad">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Salon Philosophy</div>
        <h2 data-reveal="down">Beauty, Done Honestly</h2>
      </div>
      <div class="grid grid-3">
        <div class="card premium-card" data-reveal="up">
          <div class="icon-badge">🧼</div>
          <h3>Clean &amp; Hygienic</h3>
          <p>Sanitised tools and a spotless space for every single client.</p>
        </div>
        <div class="card premium-card" data-reveal="up" style="transition-delay:.1s">
          <div class="icon-badge">🧑‍🎓</div>
          <h3>Skilled Hands</h3>
          <p>Trained, experienced professionals for every treatment category.</p>
        </div>
        <div class="card premium-card" data-reveal="up" style="transition-delay:.2s">
          <div class="icon-badge">💗</div>
          <h3>Personal Touch</h3>
          <p>No rushed appointments &mdash; every service is customised to you.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="pad tag-cream">
    <div class="container grid grid-2 cert-grid">
      <div class="certificate-frame" data-reveal="zoom">
        <span class="corner corner-tl" aria-hidden="true"></span>
        <span class="corner corner-br" aria-hidden="true"></span>
        <img
          class="certificate-img"
          src="assets/images/team/savitacertificate.png"
          alt="Savita Gurav's professional hair and skin certification">
      </div>
      <div>
        <div class="eyebrow" data-reveal="up">Credentials</div>
        <h2 data-reveal="down" style="transition-delay:.06s">Trained, Tested &amp; Certified</h2>
        <p data-reveal="up" style="transition-delay:.12s">
          Savita Gurav is a professionally certified beauty expert with over 15 years of experience in the beauty and wellness industry. Having completed her professional training at Somi's Glamour World, Vashi, she was recognized for her commitment, exceptional skills, and professionalism. Her certified expertise, combined with years of practical experience, ensures that every treatment at Sassy Salon is performed with precision, hygiene, and the highest standards of quality, giving clients a trusted and luxurious salon experience at home.
        </p>
      </div>
    </div>
  </section>

  <section class="pad tag-pink">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Our Journey</div>
        <h2 data-reveal="down">15+ Years, One Timeline</h2>
      </div>
      <div class="grid grid-4 timeline-grid">
        <div class="card premium-card timeline-card" data-reveal="up">
          <span class="step-number">🔰</span>
          <h3>The Beginning</h3>
          <p>Savita Gurav starts her journey in professional beauty care.</p>
        </div>
        <div class="card premium-card timeline-card" data-reveal="up" style="transition-delay:.1s">
          <span class="step-number">🤝</span>
          <h3>Building Trust</h3>
          <p>Sassy Salon opens its doors, growing a loyal local clientele.</p>
        </div>
        <div class="card premium-card timeline-card" data-reveal="up" style="transition-delay:.2s">
          <span class="step-number">🥇</span>
          <h3>Professional Excellence</h3>
          <p>Continued enhancing skills and delivering premium home beauty services using genuine professional products.</p>
        </div>
        <div class="card premium-card timeline-card" data-reveal="up" style="transition-delay:.3s">
          <span class="step-number">15+</span>
          <h3>Today</h3>
          <p><strong class="accent-text">15+ years strong</strong>, with daily home service across the city.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="pad">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Why Clients Trust Us</div>
        <h2 data-reveal="down">Certified. Careful. Consistent.</h2>
      </div>
      <div class="grid grid-4">
        <div class="card premium-card" data-reveal="up">
          <div class="icon-badge">📜</div>
          <h3>Certified Expertise</h3>
          <p>Professional training across hair, skin &amp; bridal disciplines.</p>
        </div>
        <div class="card premium-card" data-reveal="up" style="transition-delay:.1s">
          <div class="icon-badge">😊</div>
          <h3>Client Satisfaction</h3>
          <p>Thousands of happy, repeat clients across the years.</p>
        </div>
        <div class="card premium-card" data-reveal="up" style="transition-delay:.2s">
          <div class="icon-badge">🛠️</div>
          <h3>Modern Equipment</h3>
          <p>Updated tools and techniques for safe, effective results.</p>
        </div>
        <div class="card premium-card" data-reveal="up" style="transition-delay:.3s">
          <div class="icon-badge">👥</div>
          <h3>Personalized Home Service</h3>
          <p>Every appointment is personally handled by <strong class="accent-text">Savita Gurav</strong>, ensuring dedicated attention and professional care.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="pad tag-cream" style="text-align:center;">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Inside the Studio</div>
        <h2 data-reveal="down">A Peek at Sassy Salon</h2>
      </div>
      <a class="btn btn-outline gallery-cta" routerLink="/gallery" data-reveal="up" style="transition-delay:.1s">View Full Gallery →</a>
    </div>
  </section>
  `,
  styles: [`
    /* ============================================================
       SCROLL-REVEAL ENGINE
       Elements carrying [data-reveal] start hidden/offset and are
       flipped to their resting state by the .is-visible class,
       which is toggled on via IntersectionObserver in the component.
       ============================================================ */
    [data-reveal] {
      opacity: 0;
      transition: opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1);
      will-change: opacity, transform;
    }

    [data-reveal="down"] {
      transform: translateY(-26px);
    }

    [data-reveal="up"] {
      transform: translateY(28px);
    }

    [data-reveal="zoom"] {
      transform: scale(.86);
    }

    [data-reveal].is-visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal] {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
    }

    /* ============================================================
       TYPOGRAPHY & SPACING
       ============================================================ */
    .intro-heading {
      margin-bottom: 18px;
      line-height: 1.2;
      letter-spacing: -.01em;
    }

    .intro-grid {
      align-items: center;
      gap: clamp(32px, 5vw, 64px);
    }

    .intro-grid p {
      color: #666;
      line-height: 1.75;
      margin-bottom: 16px;
      font-size: 1.02rem;
    }

    .lead-text {
      font-size: 1.12rem;
      color: #4a4a4a !important;
    }

    .accent-text {
      background: linear-gradient(90deg, var(--secondary), var(--accent));
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 700;
    }

    @media (max-width: 900px) {
      .intro-grid { grid-template-columns: 1fr; }
      .intro-grid .portrait-wrap { order: -1; margin-bottom: 8px; }
    }

    /* ============================================================
       PREMIUM CARDS
       Soft gradient wash, rounded corners, layered shadow, and a
       lift-and-glow hover interaction. Scoped to this component so
       nothing outside the About page is affected.
       ============================================================ */
    .premium-card {
      position: relative;
      border-radius: 20px;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      box-shadow: 0 4px 18px rgba(0,0,0,.06);
      border: 1px solid rgba(0,0,0,.04);
      overflow: hidden;
      transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease, border-color .45s ease;
    }

    .premium-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top right, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%);
      opacity: 0;
      transition: opacity .45s ease;
      pointer-events: none;
    }

    .premium-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0,0,0,.1);
      border-color: color-mix(in srgb, var(--accent) 30%, transparent);
    }

    .premium-card:hover::before {
      opacity: 1;
    }

    .premium-card h3 {
      margin-top: 12px;
      margin-bottom: 8px;
      letter-spacing: -.01em;
    }

    .premium-card p {
      color: #666;
      line-height: 1.65;
    }

    .premium-card .icon-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      font-size: 1.4rem;
      background: linear-gradient(135deg, color-mix(in srgb, var(--primary) 18%, white), color-mix(in srgb, var(--accent) 14%, white));
      transition: transform .4s cubic-bezier(.34,1.56,.64,1);
    }

    .premium-card:hover .icon-badge {
      transform: scale(1.12) rotate(-6deg);
    }

    /* --- Journey timeline: numbered markers, since the content is a
       genuine chronological sequence (order carries real meaning here) --- */
    .timeline-grid {
      position: relative;
    }
    .timeline-card {
      padding-top: 30px;
    }
    .step-number {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      margin-bottom: 14px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: .88rem;
      color: #fff;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      box-shadow: 0 8px 16px rgba(0,0,0,.12);
    }
    .timeline-card h3 { margin-top: 0; }

    /* ============================================================
       CTA BUTTON
       ============================================================ */
    .gallery-cta {
      display: inline-block;
      position: relative;
      transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, color .35s ease;
    }

    .gallery-cta:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 24px rgba(0,0,0,.12);
    }

    /* ============================================================
       PORTRAIT — real photo, animated glow, name/role badge
       Sized fluidly with clamp() so it scales cleanly from a large
       desktop column down to a stacked mobile layout, instead of
       jumping between two fixed pixel sizes.
       ============================================================ */
    .portrait-wrap {
      position: relative;
      width: clamp(300px, 38vw, 480px);
      height: clamp(300px, 38vw, 480px);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    }

    /* Soft rotating gradient blob behind the photo */
    .portrait-glow {
      position: absolute;
      inset: -8%;
      border-radius: 50%;
      background: conic-gradient(from 0deg, var(--primary), var(--secondary), var(--accent), var(--primary));
      filter: blur(28px);
      opacity: .55;
      z-index: 0;
      animation: glowSpin 10s linear infinite, glowPulse 4s ease-in-out infinite;
    }

    @keyframes glowSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }

    @keyframes glowPulse {
      0%, 100% { opacity: .45; transform: scale(1) rotate(0deg); }
      50%      { opacity: .65; transform: scale(1.06) rotate(0deg); }
    }

    /* The actual client photo */
    .portrait-img {
      position: relative;
      z-index: 1;
      width: 80%;
      height: 80%;
      border-radius: 50%;
      object-fit: cover;
      box-shadow: var(--shadow-lg), 0 0 0 6px rgba(255,255,255,.9);
      animation: portraitFloat 5s ease-in-out infinite;
      transition: transform .35s ease;
    }

    .portrait-img:hover {
      transform: scale(1.05);
    }

    @keyframes portraitFloat {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-10px); }
    }

    /* Name / role card, anchored over the bottom-right of the photo —
       echoes the stat badge used on the home hero for visual continuity */
    .portrait-badge {
      position: absolute;
      z-index: 2;
      bottom: 4%;
      right: -8%;
      max-width: 220px;
      background: rgba(255,255,255,.96);
      backdrop-filter: blur(8px);
      border: 1px solid var(--line);
      border-radius: 18px;
      padding: 16px 20px;
      box-shadow: 0 18px 36px rgba(0,0,0,.16);
      text-align: left;
    }
    .portrait-badge strong {
      display: block;
      font-family: var(--serif);
      color: var(--accent);
      font-size: 1.2rem;
      line-height: 1.2;
    }
    .portrait-badge span {
      display: block;
      margin-top: 4px;
      font-size: .72rem;
      color: #888;
      text-transform: uppercase;
      letter-spacing: .06em;
    }

    @media (prefers-reduced-motion: reduce) {
      .portrait-glow, .portrait-img {
        animation: none;
      }
    }

    @media (max-width: 900px) {
      .portrait-wrap { width: clamp(280px, 60vw, 380px); height: clamp(280px, 60vw, 380px); }
    }

    @media (max-width: 480px) {
      .portrait-wrap { width: clamp(230px, 72vw, 300px); height: clamp(230px, 72vw, 300px); }
      .portrait-badge { right: -3%; bottom: 2%; padding: 10px 14px; max-width: 165px; }
      .portrait-badge strong { font-size: .95rem; }
      .portrait-badge span { font-size: .62rem; }
    }

    /* Small circular "Certified" seal, opposite corner from the name
       badge — a quiet trust signal that doesn't compete with it */
    .seal-badge {
      position: absolute;
      z-index: 2;
      top: 2%;
      left: -6%;
      width: 74px;
      height: 74px;
      border-radius: 50%;
      background: linear-gradient(160deg, #fff, #fdfaf7);
      border: 1px solid var(--line);
      box-shadow: 0 14px 28px rgba(0,0,0,.14);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      line-height: 1.1;
    }
    .seal-icon { font-size: 1.2rem; }
    .seal-text {
      font-size: .52rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: .04em;
      color: var(--accent);
      margin-top: 2px;
    }

    @media (max-width: 480px) {
      .seal-badge { width: 58px; height: 58px; top: 0; left: -3%; }
      .seal-icon { font-size: 1rem; }
      .seal-text { font-size: .44rem; }
    }

    /* ============================================================
       CERTIFICATION SECTION
       Same tilted-card language as the home page poster, reused here
       so the certificate reads as a genuine, framed credential.
       ============================================================ */
    .cert-grid {
      align-items: center;
      gap: clamp(32px, 5vw, 64px);
    }
    .cert-grid p {
      color: #666;
      line-height: 1.75;
      margin-bottom: 16px;
      font-size: 1.02rem;
    }
    @media (max-width: 900px) {
      .cert-grid { grid-template-columns: 1fr; }
      .cert-grid .certificate-frame { order: -1; margin-bottom: 8px; }
    }

    .certificate-frame {
      position: relative;
      width: min(100%, 420px);
      margin: 0 auto;
    }
    .certificate-img {
      position: relative;
      z-index: 1;
      display: block;
      width: 100%;
      height: auto;
      background: #fff;
      border-radius: 16px;
      padding: clamp(8px, 1.4vw, 14px);
      box-shadow: 0 26px 52px rgba(0,0,0,.15), 0 0 0 1px rgba(212,175,55,.16);
      transform: rotate(1.25deg);
      transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s ease;
    }
    .certificate-frame:hover .certificate-img {
      transform: rotate(0deg) scale(1.02);
      box-shadow: 0 32px 64px rgba(0,0,0,.18), 0 0 0 1px rgba(212,175,55,.24);
    }
    .certificate-frame .corner {
      position: absolute;
      width: 26px;
      height: 26px;
      border: 2px solid var(--accent);
      opacity: .5;
      z-index: 2;
      pointer-events: none;
    }
    .certificate-frame .corner-tl { top: -4%; left: -4%; border-right: none; border-bottom: none; border-radius: 8px 0 0 0; }
    .certificate-frame .corner-br { bottom: -4%; right: -4%; border-left: none; border-top: none; border-radius: 0 0 8px 0; }

    /* --- "Meet Savita Gurav" intro eyebrow --- */
    .intro-eyebrow {
      font-size: 1.15rem;
      letter-spacing: .18em;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
    }

    @media (max-width: 640px) {
      .intro-eyebrow { font-size: 1rem; letter-spacing: .14em; }
    }
  `],
})
export class AboutComponent implements AfterViewInit, OnDestroy {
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