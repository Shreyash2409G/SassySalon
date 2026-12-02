import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
  <footer>
    <div class="container footer-grid">
      <div>
        <div class="brand-name">Sassy Salon</div>
        <p style="margin-top:12px;max-width:280px;">Premium hair, skin &amp; beauty studio led by Savita Gurav — 15+ years of hands-on craft.</p>
        <div class="social-row">
          <a href="https://www.instagram.com/sassy_salon07" target="_blank" rel="noopener" class="ig-link" aria-label="Instagram">
            <svg viewBox="0 0 512 512" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="igGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#6B2FC9"/>
                  <stop offset="30%" stop-color="#C6216B"/>
                  <stop offset="65%" stop-color="#E0632B"/>
                  <stop offset="100%" stop-color="#E9A227"/>
                </linearGradient>
              </defs>
              <rect x="8" y="8" width="496" height="496" rx="140" ry="140" fill="url(#igGradient)"/>
              <rect x="70" y="70" width="372" height="372" rx="96" ry="96" fill="none" stroke="#fff" stroke-width="34"/>
              <circle cx="256" cy="256" r="90" fill="none" stroke="#fff" stroke-width="34"/>
              <circle cx="378" cy="134" r="28" fill="#fff"/>
            </svg>
          </a>
          <a href="https://wa.me/919930731407" target="_blank" rel="noopener" class="wa-link" aria-label="WhatsApp">
            <svg viewBox="0 0 32 32" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#25D366"/>
              <path fill="#fff" d="M23.47 8.52A9.9 9.9 0 0 0 16.06 5.5c-5.48 0-9.94 4.46-9.94 9.94 0 1.75.46 3.46 1.33 4.96L6 26.5l6.27-1.64a9.9 9.9 0 0 0 4.79 1.22h.01c5.48 0 9.94-4.46 9.94-9.94a9.88 9.88 0 0 0-2.94-6.62zm-7.4 15.28h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.72.98 1-3.63-.2-.31a8.25 8.25 0 0 1-1.27-4.39c0-4.56 3.71-8.27 8.28-8.27a8.24 8.24 0 0 1 8.27 8.28c0 4.56-3.71 8.27-8.27 8.27zm4.53-6.2c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.25-.65.81-.79.97-.15.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.7-.14-.24-.02-.37.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z"/>
            </svg>
          </a>
          <a href="tel:+919930731407" aria-label="Call">📞</a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a routerLink="/about">About</a></li>
          <li><a routerLink="/services">Services</a></li>
          <li><a routerLink="/gallery">Gallery</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a routerLink="/faq">FAQ</a></li>
          <li><a routerLink="/contact">Contact</a></li>
          <li><a routerLink="/appointment">Book Appointment</a></li>
        </ul>
      </div>
      <div class="contact-item">
   <span>📞</span>
   <span>+91 99307 31407</span>
</div>

<div class="contact-item">
   <span>🕒</span>
   <span>10:00 AM – 8:00 PM</span>
</div>

<div class="contact-item">
   <span>🏠</span>
   <span>Home Service Available</span>
</div>
    </div>
    <div class="container footer-bottom">
      <span>&copy; {{ year }} Sassy Salon. All rights reserved.</span>
      <span>
    Website by
    <a href="https://shreyash-gurav.netlify.app/" target="_blank" rel="noopener" style="color:var(--secondary);">
      Shreyash Gurav
    </a>
  </span>
    </div>
  </footer>
  `,
  styles: [`
    footer{
    position:relative;
    overflow:hidden;
    margin-top:80px;
    padding:70px 0 25px;
    background:
    radial-gradient(circle at top left,#5b284b 0%,transparent 35%),
    radial-gradient(circle at top right,#7c4a61 0%,transparent 25%),
    linear-gradient(135deg,#1d111b,#2a1a26,#20131d);
    color:#fff;
}

footer::before{
    content:'';
    position:absolute;
    top:0;
    left:0;
    width:100%;
    height:4px;
    background:linear-gradient(
    90deg,
    #ffd8e6,
    #d4af7f,
    #ffd8e6
    );
}

.footer-grid{
    display:grid;
    grid-template-columns:1.7fr 1fr 1fr 1.2fr;
    gap:50px;
    align-items:start;
}

.brand-name{
    font-size:32px;
    font-weight:700;
    color:white;
    font-family:var(--serif);
    margin-bottom:15px;
    letter-spacing:1px;
}

footer p{
    color:#d9c8d3;
    line-height:1.8;
    font-size:15px;
}

footer h4{
    color:white;
    margin-bottom:20px;
    font-size:18px;
    position:relative;
    display:inline-block;
}

footer h4::after{
    content:'';
    position:absolute;
    bottom:-8px;
    left:0;
    width:45px;
    height:3px;
    background:var(--secondary);
    border-radius:10px;
}

footer ul{
    list-style:none;
    padding:0;
    margin:0;
}

footer li{
    margin:14px 0;
}

footer li a{
    color:#d8c7d4;
    transition:.3s;
    display:inline-block;
}

footer li a:hover{
    color:var(--secondary);
    transform:translateX(8px);
}

.social-row{
    display:flex;
    gap:15px;
    margin-top:25px;
}

.social-row a{
    width:48px;
    height:48px;
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    background:rgba(255,255,255,.08);
    backdrop-filter:blur(10px);
    transition:.35s;
    box-shadow:0 8px 20px rgba(0,0,0,.25);
}

.social-row a:hover{
    transform:translateY(-8px) scale(1.08);
    background:var(--secondary);
}

.social-row svg{
    transition:.35s;
}

.contact-item{
    display:flex;
    align-items:flex-start;
    gap:12px;
    margin-bottom:16px;
}

.footer-bottom{
    margin-top:55px;
    border-top:1px solid rgba(255,255,255,.08);
    padding-top:22px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    flex-wrap:wrap;
    gap:15px;
    color:#bfaeba;
    font-size:14px;
}

.footer-bottom a{
    color:var(--secondary);
    font-weight:600;
}

.footer-bottom a:hover{
    color:white;
}

@media(max-width:992px){

.footer-grid{
grid-template-columns:1fr 1fr;
gap:40px;
}

}

@media(max-width:600px){

footer{
padding:60px 0 25px;
text-align:center;
}

.footer-grid{
grid-template-columns:1fr;
gap:45px;
}

.social-row{
justify-content:center;
}

.contact-item{
justify-content:center;
text-align:left;
}

.footer-bottom{
flex-direction:column;
text-align:center;
}

.brand-name{
font-size:28px;
}

}
  `],
})
export class FooterComponent {
  year = new Date().getFullYear();
}