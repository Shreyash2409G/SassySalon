import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="eyebrow" data-reveal="down">Hair &amp; Face Specialist · 15+ Years Experience</div>
        <h1 data-reveal="down" style="transition-delay:.08s">Look Radiant, <br><em>Feel Sassy.</em></h1>

        <p data-reveal="up" style="transition-delay:.16s">
          Sassy Salon brings <strong class="accent-text">premium beauty services</strong> directly to your doorstep in Panvel and nearby areas.
        </p>
        <p data-reveal="up" style="transition-delay:.24s">
          Led by <strong class="accent-text">Savita Gurav</strong>, a Hair &amp; Skin Specialist with over <strong class="accent-text">15 years of experience</strong>, we specialize in professional hair care, skincare, waxing, nail care, and body treatments &mdash; always with genuine, high-quality products.
        </p>

        <div class="hero-cta" data-reveal="up" style="transition-delay:.32s">
          <a class="btn btn-primary" routerLink="/appointment">Book Appointment ✨</a>
          <a class="btn btn-outline" href="tel:+919930731407">📞 Call Now</a>
          <a class="btn btn-wa" href="https://wa.me/919930731407?text=Hi%20Sassy%20Salon%2C%20I%27d%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">WhatsApp Us</a>
        </div>

        <div class="hero-stats" data-reveal="up" style="transition-delay:.4s">
          <div><strong>15+</strong><span>Years Experience</span></div>
          <div><strong>All Days</strong><span>Home Service</span></div>
          <div><strong>24/7</strong><span>Emergency Booking</span></div>
        </div>
      </div>

      <div class="hero-art" data-reveal="zoom" style="transition-delay:.15s">
        <div class="poster-frame">
          <span class="corner corner-tl" aria-hidden="true"></span>
          <span class="corner corner-br" aria-hidden="true"></span>
          <span class="sparkle s1" aria-hidden="true">✦</span>
          <span class="sparkle s2" aria-hidden="true">✧</span>
          <img
            src="assets/images/hero/sassySalon.png"
            alt="Sassy Salon service menu — hair care, skin care, waxing, nail care, body care and makeup, led by Savita Gurav"
            class="poster-image">
          <div class="poster-badge">
            <strong>6000+</strong>
            <span>Happy Clients</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="pad tag-cream">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Welcome</div>
        <h2 data-reveal="down">Where Every Visit Feels Like a Ritual</h2>
        <p data-reveal="up" style="transition-delay:.1s">Founded by <strong class="accent-text">Savita Gurav</strong>, Sassy Salon blends premium technique with a warm, personal touch — from a quick blow-dry to a full bridal transformation.</p>
      </div>
      <div class="counters">
        <div class="c-item" data-reveal="up"><strong>15+</strong><span>Years of Experience</span></div>
        <div class="c-item" data-reveal="up" style="transition-delay:.1s"><strong>6000+</strong><span>Happy Clients</span></div>
        <div class="c-item" data-reveal="up" style="transition-delay:.2s"><strong>40+</strong><span>Services Offered</span></div>
        <div class="c-item" data-reveal="up" style="transition-delay:.3s"><strong>7</strong><span>Days Home Service</span></div>
      </div>
    </div>
  </section>

  <section class="pad">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Why Sassy Salon</div>
        <h2 data-reveal="down">Crafted Care, Not Just a Service</h2>
      </div>
      <div class="grid grid-4">
        <div class="card service-card" data-reveal="up" style="background-image:url('assets/images/background/BG1.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">🌸</div>
            <h3>15+ Years Expertise</h3>
            <p>Savita Gurav personally trained, hands-on for every signature treatment.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.1s;background-image:url('assets/images/background/BG2.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">🧴</div>
            <h3>Genuine Products</h3>
            <p>Only certified professional brands — nothing diluted, nothing local.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.2s;background-image:url('assets/images/background/BG3.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">🏠</div>
            <h3>Home Service Daily</h3>
            <p>Salon-grade beauty at your doorstep, available all seven days.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.3s;background-image:url('assets/images/background/BG4.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">💖</div>
            <h3>Client Satisfaction First</h3>
            <p>Focused on healthy, beautiful results with personalized attention and long-term care.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="pad tag-pink">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Featured Services</div>
        <h2 data-reveal="down">Our Most-Loved Treatments</h2>
      </div>
      <div class="grid grid-4">
        <div class="card service-card" data-reveal="up" style="background-image:url('assets/images/background/BG5.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">💇</div>
            <h3>Hair Spa &amp; Styling</h3>
            <p>Nourishing rituals for shine, strength &amp; smoothness.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.1s;background-image:url('assets/images/background/BG6.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">✨</div>
            <h3>Hydrafacial</h3>
            <p>Deep-cleanse, hydrate &amp; glow in one session.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.2s;background-image:url('assets/images/background/BG7.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">💅</div>
            <h3>Spa Manicure</h3>
            <p>Soft hands, gel finish, salon-fresh nails.</p>
          </div>
        </div>
        <div class="card service-card" data-reveal="up" style="transition-delay:.3s;background-image:url('assets/images/background/BG8.png')">
          <div class="service-overlay"></div>
          <div class="service-content">
            <div class="icon-badge">🍯</div>
            <h3>Rica Waxing</h3>
            <p>Smooth, gentle hair removal for sensitive skin.</p>
          </div>
        </div>
      </div>
      <div style="text-align:center;margin-top:40px;" data-reveal="up"><a class="btn btn-outline gallery-cta" routerLink="/services">View All Services →</a></div>
    </div>
  </section>

  <section class="pad tag-cream">
    <div class="container">
      <div class="section-head">
        <div class="eyebrow center" data-reveal="up">Trusted Brands</div>
        <h2 data-reveal="down">Only Genuine Professional Products</h2>
      </div>
      <div class="grid grid-4" style="text-align:center;">
        <div data-reveal="up">
          <div class="icon-badge brand-badge" style="margin:0 auto 12px;border-radius:50%">
            <img src="assets/images/Brands/loreal.png" alt="L'Oréal Professionnel" class="brand-badge-img" loading="lazy" (error)="onBrandLogoError($event)">
            <span class="brand-badge-fallback">L'O</span>
          </div>
          <p style="font-size:.82rem;color:#777">L'Oréal Professionnel</p>
        </div>
        <div data-reveal="up" style="transition-delay:.1s">
          <div class="icon-badge brand-badge" style="margin:0 auto 12px;border-radius:50%">
            <img src="assets/images/Brands/Wella.png" alt="Wella Professional" class="brand-badge-img" loading="lazy" (error)="onBrandLogoError($event)">
            <span class="brand-badge-fallback">We</span>
          </div>
          <p style="font-size:.82rem;color:#777">Wella Professional</p>
        </div>
        <div data-reveal="up" style="transition-delay:.2s">
          <div class="icon-badge brand-badge" style="margin:0 auto 12px;border-radius:50%">
            <img src="assets/images/Brands/Matrics.png" alt="Matrix" class="brand-badge-img" loading="lazy" (error)="onBrandLogoError($event)">
            <span class="brand-badge-fallback">Mx</span>
          </div>
          <p style="font-size:.82rem;color:#777">Matrix</p>
        </div>
        <div data-reveal="up" style="transition-delay:.3s">
          <div class="icon-badge brand-badge" style="margin:0 auto 12px;border-radius:50%">
            <img src="assets/images/Brands/O3+.png" alt="O3+" class="brand-badge-img" loading="lazy" (error)="onBrandLogoError($event)">
            <span class="brand-badge-fallback">O3+</span>
          </div>
          <p style="font-size:.82rem;color:#777">O3+</p>
        </div>
      </div>
      <div style="text-align:center;margin-top:36px;" data-reveal="up"><a class="btn btn-outline gallery-cta" routerLink="/brands">See All Brands →</a></div>
    </div>
  </section>

  <section class="pad">
    <div class="container" style="text-align:center;">
      <h2 style="margin-bottom:16px;" data-reveal="down">Ready for Your Sassy Glow-Up?</h2>
      <p style="color:#666;max-width:520px;margin:0 auto 30px;transition-delay:.1s" data-reveal="up">Book online, WhatsApp us, or call directly — home service available every day of the week.</p>
      <div class="hero-cta" style="justify-content:center;transition-delay:.2s" data-reveal="up">
        <a class="btn btn-primary" routerLink="/appointment">Book Appointment</a>
        <a class="btn btn-outline" href="tel:+919930731407">📞 +91 99307 31407</a>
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

    .accent-text {
      background: linear-gradient(90deg, var(--secondary), var(--accent));
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 700;
    }

    .hero {
      min-height: 90vh; display: flex; align-items: center; position: relative; padding: 60px 0;
      background:
        radial-gradient(circle at 85% 15%, rgba(207,166,122,.28), transparent 45%),
        radial-gradient(circle at 10% 85%, rgba(248,215,230,.9), transparent 50%),
        #fff;
      overflow: hidden;
    }
    .hero-grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: 60px; align-items: center; }
    @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr; gap: 48px; } }
    .hero-copy h1 { font-size: clamp(2.4rem, 5vw, 3.9rem); margin-bottom: 20px; line-height: 1.12; letter-spacing: -.01em; }
    .hero-copy h1 em { font-style: italic; color: var(--secondary); }
    .hero-copy p { font-size: 1.06rem; line-height: 1.7; color: #555; max-width: 520px; margin-bottom: 14px; }
    .hero-cta { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 36px; margin-top: 22px; }
    .hero-stats { display: flex; gap: 34px; flex-wrap: wrap; }
    .hero-stats div strong { font-family: var(--serif); font-size: 1.9rem; color: var(--accent); display: block; }
    .hero-stats div span { font-size: .78rem; color: #777; text-transform: uppercase; letter-spacing: .1em; }

    /* --- Button hover polish --- */
    .btn { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease; }
    .btn:hover { transform: translateY(-3px); box-shadow: 0 14px 26px rgba(0,0,0,.14); }
    .gallery-cta { display: inline-block; }

    /* --- Mobile tuning for hero section --- */
    @media (max-width: 900px) {
      .hero { min-height: auto; padding: 48px 0 36px; }
      .hero-copy p { max-width: 100%; }
      .hero-stats { gap: 22px; }
    }
    @media (max-width: 480px) {
      .hero-cta { gap: 10px; }
      .hero-cta .btn { width: 100%; text-align: center; }
      .hero-stats { gap: 18px 26px; }
    }

    /* ============================================================
       HERO VISUAL — poster card
       The source asset is a fully designed service-menu graphic
       (square, text-heavy), so it's presented full-size on a
       tilted, framed card rather than cropped into a small photo
       disc. Scales fluidly from desktop down to small phones.
       ============================================================ */
    .hero-art {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
    }

    .poster-frame {
      position: relative;
      width: min(100%, 460px);
      aspect-ratio: 1 / 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .poster-frame::before {
      content: "";
      position: absolute;
      inset: -8%;
      border-radius: 36px;
      background:
        radial-gradient(circle at 25% 20%, rgba(255,120,160,.35), transparent 60%),
        radial-gradient(circle at 82% 88%, rgba(212,175,55,.26), transparent 55%);
      filter: blur(32px);
      animation: glowBreathe 6s ease-in-out infinite;
      z-index: 0;
    }

    .poster-image {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #fff;
      border-radius: 24px;
      padding: clamp(8px, 1.6vw, 16px);
      box-shadow:
        0 30px 60px rgba(0,0,0,.16),
        0 0 0 1px rgba(212,175,55,.16);
      transform: rotate(-1.75deg);
      animation: floatSoft 7s cubic-bezier(.45,.05,.55,.95) infinite;
      transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s ease;
    }
    .poster-frame:hover .poster-image {
      transform: rotate(0deg) scale(1.025);
      box-shadow:
        0 38px 74px rgba(0,0,0,.2),
        0 0 0 1px rgba(212,175,55,.26);
    }

    .corner {
      position: absolute;
      width: 30px;
      height: 30px;
      border: 2px solid var(--accent);
      opacity: .55;
      z-index: 3;
      pointer-events: none;
    }
    .corner-tl { top: -3%; left: -3%; border-right: none; border-bottom: none; border-radius: 10px 0 0 0; }
    .corner-br { bottom: -3%; right: -3%; border-left: none; border-top: none; border-radius: 0 0 10px 0; }

    .poster-badge {
      position: absolute;
      bottom: 5%;
      left: -6%;
      z-index: 4;
      display: flex;
      flex-direction: column;
      background: rgba(255,255,255,.95);
      backdrop-filter: blur(8px);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 12px 18px;
      box-shadow: 0 16px 32px rgba(0,0,0,.14);
      text-align: left;
    }
    .poster-badge strong { font-family: var(--serif); font-size: 1.4rem; color: var(--accent); line-height: 1; }
    .poster-badge span { font-size: .68rem; color: #888; text-transform: uppercase; letter-spacing: .08em; margin-top: 4px; }

    .sparkle {
      position: absolute;
      color: #d4af37;
      z-index: 3;
      animation: twinkle 3.2s ease-in-out infinite;
      pointer-events: none;
    }
    .sparkle.s1 { top: 3%; right: 8%; font-size: 1.2rem; color: #ff4d88; animation-delay: 0s; }
    .sparkle.s2 { bottom: 16%; right: -3%; font-size: 1rem; animation-delay: 1.3s; }

    @media (max-width: 900px) {
      .poster-frame { width: min(86%, 400px); }
    }
    @media (max-width: 480px) {
      .poster-frame { width: min(92%, 340px); }
      .poster-badge { left: -3%; bottom: 4%; padding: 9px 14px; }
      .poster-badge strong { font-size: 1.1rem; }
      .corner { width: 22px; height: 22px; }
    }

    @keyframes glowBreathe {
      0%,100% { transform: scale(.96); opacity: .55; }
      50% { transform: scale(1.05); opacity: .9; }
    }
    @keyframes floatSoft {
      0%,100% { transform: rotate(-1.75deg) translateY(0); }
      50% { transform: rotate(-1.75deg) translateY(-10px); }
    }
    @keyframes twinkle {
      0%,100% { opacity: 0; transform: scale(.6) rotate(0deg); }
      50% { opacity: 1; transform: scale(1) rotate(15deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .poster-image, .poster-frame::before, .sparkle { animation: none; }
    }

    .counters { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; text-align: center; }
    @media (max-width: 640px) { .counters { grid-template-columns: repeat(2,1fr); } }
    .counters .c-item {
      padding: 22px 12px;
      border-radius: 18px;
      background: linear-gradient(165deg, #ffffff, #fdfaf7);
      box-shadow: 0 4px 16px rgba(0,0,0,.05);
      transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease;
    }
    .counters .c-item:hover { transform: translateY(-6px); box-shadow: 0 16px 30px rgba(0,0,0,.09); }
    .counters .c-item strong { font-family: var(--serif); font-size: 2.4rem; color: var(--accent); display: block; }
    .counters .c-item span { font-size: .78rem; text-transform: uppercase; letter-spacing: .1em; color: #888; }

    /* --- Featured Services & Why Sassy Salon: full-card background photo with overlaid text --- */
    .service-card {
      position: relative;
      min-height: 280px;
      border-radius: 20px;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      display: flex;
      align-items: flex-end;
      overflow: hidden;
      text-align: center;
      box-shadow: 0 8px 24px rgba(0,0,0,.08);
      transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease;
    }
    .service-card:hover { transform: translateY(-8px) scale(1.015); box-shadow: 0 22px 42px rgba(0,0,0,.16); }
    .service-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(20,10,20,.88) 10%, rgba(20,10,20,.45) 55%, rgba(20,10,20,.05) 100%);
      transition: background .45s ease;
    }
    .service-content {
      position: relative;
      z-index: 2;
      padding: 24px 20px 26px;
      width: 100%;
    }
    .service-content .icon-badge {
      width: 52px;
      height: 52px;
      margin: 0 auto 14px;
      background: rgba(255,255,255,.15);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,.3);
      font-size: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: transform .4s cubic-bezier(.34,1.56,.64,1);
    }
    .service-card:hover .icon-badge { transform: scale(1.15) rotate(-6deg); }
    .service-content h3 { color: #fff; margin-bottom: 8px; }
    .service-content p { color: rgba(255,255,255,.85); font-size: .92rem; margin: 0; }
    @media (max-width: 640px) { .service-card { min-height: 220px; } }

    /* --- Brand badges: subtle lift + tint on hover --- */
    .brand-badge {
      transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease;
      overflow: hidden;
      position: relative;
    }
    .brand-badge:hover { transform: translateY(-4px) scale(1.08); box-shadow: 0 10px 20px rgba(0,0,0,.1); }
    .brand-badge-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      display: block;
    }
    /* Hidden by default — shown only if the logo image fails to load */
    .brand-badge-fallback { display: none; }
  `],
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  onBrandLogoError(event: Event): void {
    // If a brand logo image fails to load, hide it and reveal the
    // initials badge sitting right next to it in the markup instead.
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement | null;
    if (fallback) {
      fallback.style.display = 'flex';
    }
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