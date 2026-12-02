import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent), title: 'Sassy Salon | Home' },
  { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent), title: 'About | Sassy Salon' },
  { path: 'services', loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent), title: 'Services | Sassy Salon' },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent), title: 'Gallery | Sassy Salon' },
  { path: 'brands', loadComponent: () => import('./pages/brands/brands.component').then(m => m.BrandsComponent), title: 'Brands | Sassy Salon' },
  { path: 'testimonials', loadComponent: () => import('./pages/testimonials/testimonials.component').then(m => m.TestimonialsComponent), title: 'Reviews | Sassy Salon' },
  { path: 'faq', loadComponent: () => import('./pages/faq/faq.component').then(m => m.FaqComponent), title: 'FAQ | Sassy Salon' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent), title: 'Contact | Sassy Salon' },
  { path: 'appointment', loadComponent: () => import('./pages/appointment/appointment.component').then(m => m.AppointmentComponent), title: 'Book Appointment | Sassy Salon' },
  { path: '**', redirectTo: '' },
];
