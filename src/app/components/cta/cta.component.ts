import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative w-full py-32 bg-glacier-charcoal-dark dotted-bg overflow-hidden">
      <!-- Background Accent -->
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#00d9ff;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#00ff00;stop-opacity:0.3" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="100" r="150" fill="url(#accentGradient)" />
          <circle cx="1000" cy="300" r="200" fill="url(#accentGradient)" />
        </svg>
      </div>

      <div class="container mx-auto px-6 relative z-10">
        <!-- Main CTA -->
        <div class="max-w-3xl mx-auto text-center mb-20">
          <h2 class="font-display text-display-lg text-glacier-ice mb-6 glow-ice">
            READY TO EXPERIENCE PERFORMANCE?
          </h2>
          <p class="text-xl text-glacier-charcoal mb-12">
            Join the elite circle of automotive enthusiasts who demand excellence.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              class="px-12 py-4 bg-glacier-lime text-glacier-black font-display text-lg uppercase tracking-wider hover:shadow-lg hover:glow-lime-box transition-all duration-300 transform hover:scale-105"
            >
              Schedule Test Drive
            </button>
            <button
              class="px-12 py-4 border-2 border-glacier-ice text-glacier-ice font-display text-lg uppercase tracking-wider hover:bg-glacier-ice hover:text-glacier-black transition-all duration-300"
            >
              View Catalog
            </button>
          </div>
        </div>

        <!-- Stats Section -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 my-20 py-20 border-y border-glacier-charcoal">
          <div class="text-center">
            <div class="text-5xl font-display text-glacier-lime mb-2 glow-lime">
              500+
            </div>
            <div class="text-glacier-charcoal uppercase tracking-widest text-sm">
              Vehicles Delivered
            </div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-display text-glacier-ice mb-2 glow-ice">
              98%
            </div>
            <div class="text-glacier-charcoal uppercase tracking-widest text-sm">
              Customer Satisfaction
            </div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-display text-glacier-lime mb-2 glow-lime">
              24/7
            </div>
            <div class="text-glacier-charcoal uppercase tracking-widest text-sm">
              Support Available
            </div>
          </div>
        </div>

        <!-- Newsletter Section -->
        <div class="max-w-2xl mx-auto p-12 bg-glacier-black border border-glacier-ice">
          <h3 class="font-display text-2xl text-glacier-ice mb-4 uppercase">
            Stay Updated
          </h3>
          <p class="text-glacier-charcoal mb-8">
            Subscribe to receive the latest updates on new models, performance metrics, and exclusive events.
          </p>

          <form class="flex flex-col sm:flex-row gap-4" (ngSubmit)="onSubscribe()">
            <input
              type="email"
              placeholder="Enter your email"
              class="flex-1 px-6 py-3 bg-glacier-charcoal-dark border border-glacier-charcoal text-glacier-charcoal placeholder-glacier-charcoal focus:outline-none focus:border-glacier-ice transition-colors"
              required
            />
            <button
              type="submit"
              class="px-8 py-3 bg-glacier-lime text-glacier-black font-display uppercase tracking-wider hover:shadow-lg transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        <!-- Footer -->
        <div class="mt-20 pt-12 border-t border-glacier-charcoal text-center">
          <div class="flex items-center justify-center gap-4 mb-6">
            <div class="w-8 h-8 bg-glacier-lime rounded-full flex items-center justify-center">
              <span class="text-glacier-black font-bold">⚡</span>
            </div>
            <span class="font-display text-xl text-glacier-ice">CARS SHOWCASE</span>
          </div>
          <p class="text-glacier-charcoal text-sm mb-8">
            Premium automotive experience engineered for performance
          </p>
          <div class="flex justify-center gap-8 mb-8">
            <a href="#" class="text-glacier-ice hover:text-glacier-lime transition-colors">About</a>
            <a href="#" class="text-glacier-ice hover:text-glacier-lime transition-colors">Models</a>
            <a href="#" class="text-glacier-ice hover:text-glacier-lime transition-colors">Contact</a>
            <a href="#" class="text-glacier-ice hover:text-glacier-lime transition-colors">Support</a>
          </div>
          <div class="text-glacier-charcoal text-xs">
            © 2024 Cars Showcase. All rights reserved. | Glacier Steel Design
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    input::placeholder {
      color: var(--color-charcoal);
    }

    input:focus {
      border-color: var(--color-ice);
    }
  `]
})
export class CtaComponent implements OnInit {
  ngOnInit(): void {
    // CTA initialization
  }

  onSubscribe(): void {
    console.log('Subscribe button clicked');
    // Add subscription logic here
  }
}
