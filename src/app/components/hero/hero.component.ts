import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section
      class="relative w-full h-screen flex items-center justify-center overflow-hidden dotted-bg"
      [@fadeIn]="isVisible"
    >
      <!-- Background Image -->
      <div
        class="absolute inset-0 bg-cover bg-center"
        [style.backgroundImage]="'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663765025951/kqdYSLBfzVyhCz6BG64eNK/hero-banner-78NUrQLKjLcqdgYDwGnLSN.webp)'"
        [style.backgroundPosition]="'center'"
      ></div>

      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-b from-glacier-black/40 via-glacier-black/60 to-glacier-black"></div>

      <!-- Content -->
      <div class="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <h1
          class="font-display text-display-xl text-glacier-ice mb-6 glow-ice"
          [@slideUp]="isVisible"
        >
          ZERO COMPROMISE
        </h1>
        <h2
          class="font-display text-display-lg text-glacier-lime mb-8 glow-lime"
          [@slideUp]="isVisible"
        >
          MAXIMUM VELOCITY
        </h2>
        <p
          class="text-xl text-glacier-charcoal mb-12 max-w-2xl mx-auto leading-relaxed"
          [@slideUp]="isVisible"
        >
          Experience the pinnacle of automotive engineering. Where precision meets performance.
        </p>

        <!-- CTA Button -->
        <button
          class="px-12 py-4 bg-glacier-lime text-glacier-black font-display text-lg uppercase tracking-wider hover:shadow-lg hover:glow-lime-box transition-all duration-300 transform hover:scale-105"
          [@slideUp]="isVisible"
        >
          Explore Performance
        </button>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div class="text-glacier-ice text-sm uppercase tracking-widest mb-2">Scroll</div>
        <div class="w-6 h-10 border-2 border-glacier-ice rounded-full flex items-center justify-center">
          <div class="w-1 h-2 bg-glacier-ice rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
  animations: [
    trigger('fadeIn', [
      state('in', style({ opacity: 1 })),
      transition(':enter', [
        style({ opacity: 0 }),
        animate('600ms cubic-bezier(0.23, 1, 0.32, 1)')
      ])
    ]),
    trigger('slideUp', [
      state('in', style({ opacity: 1, transform: 'translateY(0)' })),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(2rem)' }),
        animate('600ms 200ms cubic-bezier(0.23, 1, 0.32, 1)')
      ])
    ])
  ]
})
export class HeroComponent implements OnInit {
  isVisible = false;

  ngOnInit(): void {
    this.isVisible = true;
  }
}
