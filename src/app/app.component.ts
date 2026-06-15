import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from './components/hero/hero.component';
import { PerformanceComponent } from './components/performance/performance.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { CtaComponent } from './components/cta/cta.component';
import { ScrollService } from './services/scroll.service';

/**
 * Glacier Steel Design Philosophy:
 * - Dark alpine technical theme with black/ice/lime color system
 * - Scroll-driven animations and frame sequences
 * - Bold condensed typography (Bebas Neue)
 * - Dotted background texture for depth
 * - Minimal, precise, performance-focused aesthetic
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    PerformanceComponent,
    GalleryComponent,
    CtaComponent
  ],
  template: `
    <div class="relative w-full bg-glacier-black text-glacier-charcoal overflow-x-hidden">
      <!-- Scroll Progress Indicator -->
      <div
        class="fixed top-0 left-0 h-1 bg-gradient-to-r from-glacier-ice to-glacier-lime z-50 transition-all duration-300"
        [style.width.%]="scrollProgress"
      ></div>

      <!-- Main Content -->
      <main class="relative">
        <app-hero></app-hero>
        <app-performance></app-performance>
        <app-gallery></app-gallery>
        <app-cta></app-cta>
      </main>
    </div>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  scrollProgress = 0;

  constructor(private scrollService: ScrollService) {}

  ngOnInit(): void {
    this.scrollService.scrollProgress$.subscribe(progress => {
      this.scrollProgress = progress;
    });
  }
}
