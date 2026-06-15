import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

interface CarImage {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  specs: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative w-full py-32 bg-glacier-black dotted-bg overflow-hidden">
      <div class="container mx-auto px-6">
        <!-- Section Header -->
        <div class="mb-20 text-center">
          <h2 class="font-display text-display-lg text-glacier-lime mb-6 glow-lime">
            AUTOMOTIVE EXCELLENCE
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-glacier-lime to-glacier-ice mx-auto"></div>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            *ngFor="let car of carGallery; let i = index"
            class="group relative overflow-hidden border border-glacier-charcoal hover:border-glacier-ice transition-all duration-300 transform hover:scale-105 cursor-pointer"
            [style.animationDelay]="(i * 100) + 'ms'"
          >
            <!-- Image Container -->
            <div class="relative w-full h-80 overflow-hidden bg-glacier-charcoal-dark">
              <img
                [src]="car.imageUrl"
                [alt]="car.title"
                class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <!-- Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-glacier-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <!-- Content -->
            <div class="p-8 bg-glacier-charcoal-dark border-t border-glacier-charcoal">
              <h3 class="font-display text-xl text-glacier-ice mb-2 uppercase">
                {{ car.title }}
              </h3>
              <p class="text-glacier-charcoal text-sm mb-4">
                {{ car.description }}
              </p>
              <div class="spec-text text-xs uppercase tracking-wider">
                {{ car.specs }}
              </div>
            </div>

            <!-- Hover Accent -->
            <div class="absolute top-0 right-0 w-1 h-0 bg-glacier-lime group-hover:h-full transition-all duration-300"></div>
          </div>
        </div>

        <!-- Featured Section -->
        <div class="mt-20 p-12 bg-gradient-to-r from-glacier-charcoal-dark to-glacier-black border border-glacier-ice">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <!-- Featured Image -->
            <div class="relative overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663765025951/kqdYSLBfzVyhCz6BG64eNK/car-detail-1-SstPFPiJs3CKQGiA5auDXE.webp"
                alt="Featured Car"
                class="w-full h-96 object-cover"
              />
              <div class="absolute inset-0 border-2 border-glacier-ice"></div>
            </div>

            <!-- Featured Content -->
            <div>
              <div class="text-glacier-ice text-sm uppercase tracking-widest mb-4">Featured</div>
              <h3 class="font-display text-display-md text-glacier-lime mb-6 glow-lime">
                PRECISION ENGINEERING
              </h3>
              <p class="text-glacier-charcoal mb-8 leading-relaxed">
                Every detail meticulously crafted for optimal performance. From aerodynamic curves to precision-engineered components, this vehicle represents the pinnacle of automotive innovation.
              </p>

              <!-- Features List -->
              <div class="space-y-3 mb-8">
                <div class="flex items-center gap-3">
                  <div class="w-2 h-2 bg-glacier-lime"></div>
                  <span class="spec-text text-sm">Carbon Fiber Construction</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-2 h-2 bg-glacier-lime"></div>
                  <span class="spec-text text-sm">Advanced Aerodynamics</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-2 h-2 bg-glacier-lime"></div>
                  <span class="spec-text text-sm">Precision Suspension</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-2 h-2 bg-glacier-lime"></div>
                  <span class="spec-text text-sm">Cutting-Edge Technology</span>
                </div>
              </div>

              <button class="px-8 py-3 bg-glacier-ice text-glacier-black font-display uppercase tracking-wider hover:shadow-lg hover:glow-ice-box transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class GalleryComponent implements OnInit {
  carGallery: CarImage[] = [
    {
      id: 1,
      title: 'Model S',
      description: 'Sleek design meets raw power',
      imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765025951/kqdYSLBfzVyhCz6BG64eNK/car-detail-1-SstPFPiJs3CKQGiA5auDXE.webp',
      specs: '587 HP | 2.9s 0-60'
    },
    {
      id: 2,
      title: 'GT Edition',
      description: 'Track-focused performance',
      imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765025951/kqdYSLBfzVyhCz6BG64eNK/car-detail-1-SstPFPiJs3CKQGiA5auDXE.webp',
      specs: '650 HP | 2.7s 0-60'
    },
    {
      id: 3,
      title: 'Hybrid Pro',
      description: 'Efficiency without compromise',
      imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765025951/kqdYSLBfzVyhCz6BG64eNK/car-detail-1-SstPFPiJs3CKQGiA5auDXE.webp',
      specs: '450 HP | 3.5s 0-60'
    }
  ];

  ngOnInit(): void {
    // Gallery initialization
  }
}
