import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GALLERY, GALLERY_FILTERS, GAL_GRADIENTS } from '../../data/gallery.data';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center" data-reveal="up">Gallery</div>
      <h1 data-reveal="down" style="transition-delay:.08s">Moments of Transformation</h1>
      <div class="breadcrumb" data-reveal="up" style="transition-delay:.16s"><a routerLink="/">Home</a> / Gallery</div>
    </div>
  </div>

  <section class="pad">
    <div class="container">
      <div class="filter-row" data-reveal="up">
        <div *ngFor="let f of filters" class="cat-chip" [ngClass]="'cat-' + f" [class.active]="active === f" (click)="active = f">
          {{ f === 'all' ? 'All' : (f === 'beforeafter' ? 'Before/After' : (f | titlecase)) }}
        </div>
      </div>

      <div class="masonry" *ngIf="filteredItems().length">
        <div
          class="g-item"
          *ngFor="let g of filteredItems(); let i = index"
          [style.height.px]="g.image ? null : (180 + (i % 3) * 40)"
          [style.animation-delay.ms]="(i % 9) * 60">
          <img *ngIf="g.image" [src]="g.image" [alt]="g.label" class="g-img" loading="lazy">
          <div *ngIf="!g.image" class="ph" [style.background]="gradients[i % gradients.length]">
            {{ g.label }}
          </div>
          <div class="g-overlay">
            <span class="g-view">🔍 View</span>
          </div>
          <span class="gtag">{{ g.category }}</span>
        </div>
      </div>

      <div *ngIf="!filteredItems().length" class="no-results" data-reveal="zoom">
        <span class="no-results-icon">🖼️</span>
        <h3>No photos in this category yet</h3>
        <p>Check back soon, or browse another category above.</p>
      </div>
    </div>
  </section>

<section class="pad tag-cream">
  <div class="container">

    <div class="section-head">
      <div class="eyebrow center" data-reveal="up">Instagram Reels</div>
      <h2 data-reveal="down">Watch the Transformations</h2>
    </div>

    <div class="grid grid-3">

      <a
        class="reel"
        data-reveal="up"
        href="https://www.instagram.com/reel/DU2luJ3iPom/?igsh=OTdyd2t4ZGFlZHBx"
        target="_blank">

        <img src="assets/images/gallery/Reel3.png" alt="Hair Transformation">

        <div class="overlay">
          <div class="play">▶</div>
          <h3>Hair Color Transformation</h3>
        </div>

      </a>

      <a
        class="reel"
        data-reveal="up"
        style="transition-delay:.1s"
        href="https://www.instagram.com/reel/DKJ58gtxhsO/?igsh=MTQ1cGRjMDcxOWhxeA=="
        target="_blank">

        <img src="assets/images/gallery/Reel2.png" alt="Skin Care">

        <div class="overlay">
          <div class="play">▶</div>
          <h3>Healthy Hair Shine</h3>
        </div>

      </a>

      <a
        class="reel"
        data-reveal="up"
        style="transition-delay:.2s"
        href="https://www.instagram.com/reel/DFLTrhCSlz-/?igsh=aWdmdTBhZ2JyNHh0"
        target="_blank">

        <img src="assets/images/gallery/Reel1.png" alt="Beauty Treatment">

        <div class="overlay">
          <div class="play">▶</div>
          <h3>Silky Smooth Hair</h3>
        </div>

      </a>

    </div>
      <div style="text-align:center;margin-top:30px;" data-reveal="up">
        <a class="btn btn-primary" href="https://www.instagram.com/sassy_salon07" target="_blank" rel="noopener">See More on Instagram →</a>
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

    /* --- Filter chips: same per-category color system as the Services page --- */
    .filter-row { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-bottom: 36px; }
    .cat-chip {
      cursor: pointer; white-space: nowrap;
      padding: 9px 18px; border-radius: 100px; font-size: .88rem; font-weight: 600;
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
    .cat-all       { --cat-color: var(--accent); --cat-color-soft: rgba(139,94,131,.28); }
    .cat-hair      { --cat-color: #ff4d88; --cat-color-soft: rgba(255,77,136,.28); }
    .cat-skin      { --cat-color: #d4af37; --cat-color-soft: rgba(212,175,55,.28); }
    .cat-makeup    { --cat-color: #c2185b; --cat-color-soft: rgba(194,24,91,.28); }
    .cat-waxing    { --cat-color: #e08a2b; --cat-color-soft: rgba(224,138,43,.28); }
    .cat-nails     { --cat-color: #a86bb0; --cat-color-soft: rgba(168,107,176,.28); }
    .cat-body      { --cat-color: #3fa07a; --cat-color-soft: rgba(63,160,122,.28); }
    .cat-beforeafter { --cat-color: #4a4a4a; --cat-color-soft: rgba(74,74,74,.24); }

    .masonry { column-count: 3; column-gap: 20px; }
    @media (max-width: 900px) { .masonry { column-count: 2; } }
    @media (max-width: 560px) { .masonry { column-count: 1; } }
    .g-item {
      position: relative; break-inside: avoid; margin-bottom: 20px; border-radius: 18px;
      overflow: hidden; box-shadow: var(--shadow); cursor: pointer;
      transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease;
      /* Items pop in on creation — this replays automatically whenever the
         filter changes and new items are added to the masonry grid. */
      animation: galleryPop .6s cubic-bezier(.2,.8,.2,1) both;
    }
    .g-item:hover { transform: translateY(-6px); box-shadow: 0 16px 30px rgba(0,0,0,.14); }
    .g-img {
      width: 100%; height: auto; display: block; transition: transform .4s ease;
    }
    .g-item:hover .g-img { transform: scale(1.06); }
    .ph {
      height: 100%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
      color: #fff; font-family: var(--serif); position: relative; text-align: center; padding: 10px;
    }

    /* --- Hover overlay: quiet by default, gently reveals a "View" cue --- */
    .g-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(20,10,20,.55), transparent 55%);
      opacity: 0;
      display: flex; align-items: flex-end; justify-content: center;
      padding-bottom: 44px;
      transition: opacity .35s ease;
      z-index: 1;
      pointer-events: none;
    }
    .g-item:hover .g-overlay { opacity: 1; }
    .g-view {
      color: #fff; font-size: .82rem; font-weight: 600; letter-spacing: .04em;
      background: rgba(255,255,255,.18); backdrop-filter: blur(6px);
      padding: 8px 16px; border-radius: 100px; border: 1px solid rgba(255,255,255,.4);
      transform: translateY(8px);
      transition: transform .35s ease;
    }
    .g-item:hover .g-view { transform: translateY(0); }

    .gtag {
      position: absolute; bottom: 12px; left: 14px; font-family: var(--sans); font-size: .7rem;
      letter-spacing: .1em; text-transform: uppercase; background: rgba(0,0,0,.35); color: #fff;
      padding: 5px 12px; border-radius: 100px; z-index: 2;
    }

    @keyframes galleryPop {
      from { opacity: 0; transform: translateY(22px) scale(.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .g-item { animation: none; }
    }

    /* --- No-results state, matching the Services page pattern --- */
    .no-results {
      text-align: center; padding: 52px 24px; margin: 20px 0;
      border-radius: 20px;
      background: linear-gradient(165deg, #ffffff 0%, #fdfaf7 100%);
      border: 1px solid rgba(0,0,0,.04);
    }
    .no-results-icon { font-size: 2rem; display: block; margin-bottom: 10px; }
    .no-results h3 { font-size: 1.15rem; margin-bottom: 6px; }
    .no-results p { color: #777; margin: 0; }

    .reel{
    position: relative;
    display: block;
    overflow: hidden;
    border-radius:20px;
    aspect-ratio:9/16;
    box-shadow: var(--shadow);
    text-decoration:none;
    transition:.35s;
}

.reel img{
    width:100%;
    height:100%;
    object-fit:cover;
    display:block;
    transition:.5s;
}

.reel .overlay{
    position:absolute;
    inset:0;
    background:linear-gradient(
        to top,
        rgba(0,0,0,.75),
        rgba(0,0,0,.15),
        transparent
    );

    display:flex;
    flex-direction:column;
    justify-content:flex-end;
    align-items:center;
    padding:22px;
}

.play{
    position:absolute;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%);
    width:72px;
    height:72px;
    border-radius:50%;
    background:rgba(255,255,255,.92);
    color:#a15d8f;
    font-size:30px;
    display:flex;
    align-items:center;
    justify-content:center;
    transition:.35s;
}

.overlay h3{
    color:#fff;
    margin:0;
    font-size:1.3rem;
    font-family:var(--serif);
}

.reel:hover{
    transform:translateY(-8px);
}

.reel:hover img{
    transform:scale(1.08);
}

.reel:hover .play{
    transform:translate(-50%,-50%) scale(1.15);
}

    /* ---------- Mobile tuning ---------- */
    @media (max-width: 640px) {
      .filter-row { gap: 8px; margin-bottom: 26px; }
      .cat-chip { font-size: .8rem; padding: 8px 14px; }
      .masonry { column-gap: 14px; }
      .g-item { margin-bottom: 14px; border-radius: 14px; }
    }
  `],
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  items = GALLERY;
  filters = GALLERY_FILTERS;
  gradients = GAL_GRADIENTS;
  active = 'all';
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  filteredItems() {
    return this.active === 'all' ? this.items : this.items.filter((g) => g.category === this.active);
  }

  ngAfterViewInit(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Only the static, non-filtered elements use the scroll-triggered
    // [data-reveal] engine. The masonry grid items animate on creation
    // via the .g-item CSS animation instead, since they mount/unmount
    // as the filter chips are clicked.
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