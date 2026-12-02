import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="page-hero">
    <div class="container">
      <div class="eyebrow center">Book Appointment</div>
      <h1>Reserve Your Sassy Slot</h1>
      <div class="breadcrumb">
        <a routerLink="/">Home</a> / Book Appointment
      </div>
    </div>
  </div>

  <section class="pad">
    <div class="container apt-wrap">

      <!-- Left Side -->
      <div>

        <div class="apt-info-card">
          <h3>Booking Info</h3>

          <div class="info-row">
            🕒
            <div>Open 10:00 AM – 8:00 PM, every day</div>
          </div>

          <div class="info-row">
            🏠
            <div>Home service available all days</div>
          </div>

          <div class="info-row">
            🚨
            <div>Emergency booking available on request</div>
          </div>

          <div class="info-row">
            💬
            <div>Submitting this form opens WhatsApp with your details pre-filled.</div>
          </div>
        </div>

        <div class="card">
          <h3>Prefer to talk first?</h3>

          <p style="margin-bottom:16px;">
            Call or WhatsApp Savita Gurav directly for a quick discussion about your appointment.
          </p>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a class="btn btn-outline btn-sm" href="tel:+919930731407">
              📞 Call
            </a>

            <a
              class="btn btn-wa btn-sm"
              href="https://wa.me/919930731407"
              target="_blank"
              rel="noopener">

              <i class="fa-brands fa-whatsapp"></i> WhatsApp
            </a>
          </div>
        </div>

      </div>

      <!-- Right Side -->
      <div class="form-card">

        <h3 style="margin-bottom:24px;">
          Appointment Details
        </h3>

        <form #aptForm="ngForm" (ngSubmit)="submit(aptForm)" novalidate>

          <div class="field-row">

            <div class="field">
              <label>Full Name *</label>

              <input
                type="text"
                name="name"
                [(ngModel)]="model.name"
                #nameField="ngModel"
                required
                [class.invalid]="nameField.invalid && (nameField.touched || aptForm.submitted)"
                placeholder="Your name">

              <div class="error-text" *ngIf="nameField.invalid && (nameField.touched || aptForm.submitted)">
                Please enter your full name.
              </div>
            </div>

            <div class="field">
              <label>Phone Number *(Calling)</label>

              <input
                type="tel"
                name="phone"
                [(ngModel)]="model.phone"
                #phoneField="ngModel"
                required
                pattern="^[+]?[0-9\\s-]{7,15}$"
                [class.invalid]="phoneField.invalid && (phoneField.touched || aptForm.submitted)"
                placeholder="+91">

              <div class="error-text" *ngIf="phoneField.invalid && (phoneField.touched || aptForm.submitted)">
                <span *ngIf="phoneField.errors?.['required']">Phone number is required.</span>
                <span *ngIf="phoneField.errors?.['pattern']">Enter a valid phone number.</span>
              </div>
            </div>

          </div>

          <div class="field">
            <label>Email</label>

            <input
              type="email"
              name="email"
              [(ngModel)]="model.email"
              placeholder="you@example.com">
          </div>

          <div class="field">
            <label>Service *</label>

            <select
              [(ngModel)]="model.service"
              name="service"
              #serviceField="ngModel"
              required
              [class.invalid]="serviceField.invalid && (serviceField.touched || aptForm.submitted)">

              <option value="">Select a service</option>

              <optgroup label="Hair">
                <option>Hair Cut (Women)</option>
                <option>Hair Spa</option>
                <option>Hair Coloring</option>
                <option>Hair Straightening</option>
                <option>Hair Smoothening</option>
                <option>Keratin Treatment</option>
                <option>Blow Dry</option>
                <option>Hair Styling</option>
              </optgroup>

              <optgroup label="Skin & Facial">
                <option>Basic Facial</option>
                <option>Gold Facial</option>
                <option>Diamond Facial</option>
                <option>Hydrafacial</option>
                <option>De-Tan Treatment</option>
                <option>Cleanup</option>
              </optgroup>

              <optgroup label="Makeup">
                <option>Party Makeup</option>
              </optgroup>

              <optgroup label="Waxing">
                <option>Full Arms Waxing</option>
                <option>Full Legs Waxing</option>
                <option>Full Body Waxing</option>
                <option>Rica Waxing</option>
              </optgroup>

              <optgroup label="Nails">
                <option>Spa Manicure</option>
                <option>Spa Pedicure</option>
                <option>Nail Art</option>
                <option>Gel Polish</option>
              </optgroup>

              <optgroup label="Body Care">
                <option>Body Polishing</option>
                <option>Body Massage</option>
                <option>Aromatherapy Massage</option>
              </optgroup>

            </select>

            <div class="error-text" *ngIf="serviceField.invalid && (serviceField.touched || aptForm.submitted)">
              Please select a service.
            </div>
          </div>

          <div class="field-row">

            <div class="field">
              <label>Preferred Date *</label>

              <input
                type="date"
                name="date"
                [(ngModel)]="model.date"
                #dateField="ngModel"
                required
                [min]="minDate"
                [class.invalid]="dateField.invalid && (dateField.touched || aptForm.submitted)">

              <div class="error-text" *ngIf="dateField.invalid && (dateField.touched || aptForm.submitted)">
                <span *ngIf="dateField.errors?.['required']">Please choose a date.</span>
                <span *ngIf="dateField.errors?.['min'] || dateField.errors?.['pastDate']">Date can't be in the past.</span>
              </div>
            </div>

            <div class="field">
              <label>Preferred Time *</label>

              <input
                type="time"
                name="time"
                [(ngModel)]="model.time"
                #timeField="ngModel"
                required
                [class.invalid]="timeField.invalid && (timeField.touched || aptForm.submitted)">

              <div class="error-text" *ngIf="timeField.invalid && (timeField.touched || aptForm.submitted)">
                Please choose a time.
              </div>
            </div>

          </div>

          <div class="field">
            <label>Home Address *</label>

            <input
              type="text"
              name="address"
              [(ngModel)]="model.address"
              #addressField="ngModel"
              required
              minlength="10"
              [class.invalid]="addressField.invalid && (addressField.touched || aptForm.submitted)"
              placeholder="Enter your complete address">

            <div class="error-text" *ngIf="addressField.invalid && (addressField.touched || aptForm.submitted)">
              <span *ngIf="addressField.errors?.['required']">Address is required.</span>
              <span *ngIf="addressField.errors?.['minlength']">Please enter a more complete address.</span>
            </div>
          </div>

          <div class="field">
            <label>Special Instructions</label>

            <textarea
              rows="3"
              name="msg"
              [(ngModel)]="model.msg"
              placeholder="Anything we should know?">
            </textarea>
          </div>

          <div class="error-text form-error" *ngIf="aptForm.submitted && aptForm.invalid">
            Please fill in all required fields correctly before submitting.
          </div>

          <button
            type="submit"
            class="btn btn-primary btn-full">

            Submit & Book Your Appointment

          </button>

        </form>

      </div>

    </div>
  </section>
  `,
  styles: [`
    .apt-wrap{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:50px;
      align-items:start;
    }

    @media(max-width:900px){
      .apt-wrap{
        grid-template-columns:1fr;
      }
    }

    .form-card{
      background:#fff;
      border:1px solid var(--line);
      border-radius:28px;
      padding:40px;
      box-shadow:var(--shadow-lg);
    }

    .apt-info-card{
      background:linear-gradient(160deg,var(--accent),#6f4a69);
      color:#fff;
      border-radius:28px;
      padding:40px;
      margin-bottom:24px;
    }

    .apt-info-card h3{
      color:#fff;
    }

    .apt-info-card .info-row{
      display:flex;
      gap:12px;
      align-items:flex-start;
      margin-top:18px;
      font-size:.9rem;
      color:#eaddf0;
    }

    input.invalid,
    select.invalid,
    textarea.invalid{
      border-color:#d9534f !important;
      box-shadow:0 0 0 1px #d9534f;
    }

    .error-text{
      color:#d9534f;
      font-size:.8rem;
      margin-top:6px;
      line-height:1.3;
    }

    .form-error{
      margin-bottom:16px;
      font-weight:600;
    }
  `]
})
export class AppointmentComponent implements OnInit {

  model = {
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    address: '',
    msg: '',
    contact: 'WhatsApp'
  };

  // used as the [min] bound on the date input so past dates are blocked
  minDate: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  submit(form: NgForm) {

    if (form.invalid) {
      // touch every control so its individual error message shows up
      Object.values(form.controls).forEach(control => control.markAsTouched());
      return;
    }

    const m = this.model;

    const lines = [
      '🌸 New Appointment Request',
      `Name: ${m.name}`,
      `Phone: ${m.phone}`,
      m.email ? `Email: ${m.email}` : '',
      `Service: ${m.service}`,
      `Date: ${m.date}`,
      `Time: ${m.time}`,
      'Home Service: Yes',
      `Address: ${m.address}`,
      m.msg ? `Special Instructions: ${m.msg}` : '',
      `Preferred Contact: ${m.contact}`
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));

    window.open(
      `https://wa.me/919930731407?text=${text}`,
      '_blank'
    );
  }

}