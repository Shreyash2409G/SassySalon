import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Review {
  quote: string;
  name: string;
  tag: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center">Testimonials</div>
      <h1>Stories From Our Clients</h1>
      <div class="breadcrumb"><a routerLink="/">Home</a> / Testimonials</div>
    </div>
  </div>
  <section class="pad">
    <div class="container">
      <div class="grid grid-3">
        <div class="card" *ngFor="let r of reviews">
          <div class="stars">★★★★★</div>
          <p class="quote">"{{ r.quote }}"</p>
          <div class="avatar-row">
            <div class="avatar">{{ r.name.charAt(0) }}</div>
            <div><strong>{{ r.name }}</strong><div style="font-size:.78rem;color:#888">{{ r.tag }}</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `,
})
export class TestimonialsComponent {
  reviews: Review[] = [
    { quote: "Best hair spa I've had in Panvel. Savita ma'am really knows what suits your hair type.", name: 'Priya M.', tag: 'Google Review' },
    { quote: "Home service for my mom's pedicure was so convenient and professional.", name: 'Rina D.', tag: 'Google Review' },
    { quote: 'My Hydrafacial left my skin glowing for weeks. Booking again before Diwali!', name: 'Anjali S.', tag: 'Google Review' },
    { quote: 'Bridal package was worth every rupee — felt calm and gorgeous the whole day.', name: 'Sneha K.', tag: 'Diamond Bridal Package' },
    { quote: 'Very hygienic salon and the staff explains every step before starting.', name: 'Meera J.', tag: 'Google Review' },
    { quote: 'Quick emergency booking before a family function — lifesaver!', name: 'Divya T.', tag: 'Emergency Booking' },
  ];
}
