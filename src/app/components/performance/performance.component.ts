import { Component, OnInit, ViewChild, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

interface PerformanceMetric {
  label: string;
  value: string;
  unit: string;
  isHighlight: boolean;
}

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section
      class="relative w-full py-32 bg-glacier-charcoal-dark dotted-bg overflow-hidden"
      #performanceSection
    >
      <div class="container mx-auto px-6">
        <!-- Section Header -->
        <div class="mb-20 text-center">
          <h2 class="font-display text-display-lg text-glacier-ice mb-6 glow-ice">
            ENGINEERED FOR PERFORMANCE
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-glacier-ice to-glacier-lime mx-auto"></div>
        </div>

        <!-- Performance Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div
            *ngFor="let metric of performanceMetrics; let i = index"
            class="p-8 border border-glacier-charcoal hover:border-glacier-ice transition-all duration-300 transform hover:scale-105"
            [style.animationDelay]="(i * 80) + 'ms'"
          >
            <div class="text-glacier-charcoal text-sm uppercase tracking-widest mb-4">
              {{ metric.label }}
            </div>
            <div
              class="text-5xl font-display mb-2"
              [ngClass]="metric.isHighlight ? 'text-glacier-lime glow-lime' : 'text-glacier-ice glow-ice'"
            >
              {{ metric.value }}
            </div>
            <div class="text-glacier-charcoal text-sm uppercase tracking-widest">
              {{ metric.unit }}
            </div>
          </div>
        </div>

        <!-- Performance Visualization -->
        <div class="mt-20 p-12 bg-glacier-black border border-glacier-charcoal">
          <div class="flex items-center justify-between mb-8">
            <h3 class="font-display text-display-md text-glacier-ice">POWER DELIVERY</h3>
            <div class="text-glacier-lime spec-text">587 HP @ 7000 RPM</div>
          </div>

          <!-- Chart Visualization -->
          <div class="relative h-48 bg-glacier-charcoal-dark rounded-sm overflow-hidden">
            <svg class="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
              <!-- Grid -->
              <g stroke="rgba(255, 255, 255, 0.1)" stroke-width="1">
                <line x1="0" y1="50" x2="400" y2="50" />
                <line x1="0" y1="100" x2="400" y2="100" />
                <line x1="0" y1="150" x2="400" y2="150" />
              </g>

              <!-- Power Curve -->
              <polyline
                points="0,180 40,160 80,130 120,90 160,50 200,30 240,35 280,50 320,70 360,90 400,110"
                fill="none"
                stroke="#00d9ff"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <!-- Torque Curve -->
              <polyline
                points="0,170 40,150 80,120 120,80 160,40 200,20 240,30 280,60 320,90 360,120 400,140"
                fill="none"
                stroke="#00ff00"
                stroke-width="2"
                stroke-dasharray="5,5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <!-- Axis Labels -->
              <text x="10" y="195" font-size="12" fill="#999999">0</text>
              <text x="380" y="195" font-size="12" fill="#999999">8000</text>
              <text x="5" y="35" font-size="12" fill="#999999">600</text>
              <text x="5" y="185" font-size="12" fill="#999999">0</text>
            </svg>
          </div>

          <!-- Legend -->
          <div class="flex gap-8 mt-6">
            <div class="flex items-center gap-2">
              <div class="w-4 h-1 bg-glacier-ice"></div>
              <span class="text-glacier-charcoal text-sm">Power (HP)</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-4 h-1 bg-glacier-lime" style="border-top: 2px dashed #00ff00;"></div>
              <span class="text-glacier-charcoal text-sm">Torque (NM)</span>
            </div>
          </div>
        </div>

        <!-- Specifications Table -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="p-8 bg-glacier-black border border-glacier-charcoal">
            <h4 class="font-display text-glacier-ice mb-6 uppercase">Engine Specs</h4>
            <div class="space-y-4 spec-text text-sm">
              <div class="flex justify-between">
                <span>Displacement:</span>
                <span>3.9L Twin-Turbo</span>
              </div>
              <div class="flex justify-between">
                <span>Power:</span>
                <span>587 HP</span>
              </div>
              <div class="flex justify-between">
                <span>Torque:</span>
                <span>553 NM</span>
              </div>
              <div class="flex justify-between">
                <span>0-60 MPH:</span>
                <span>2.9 SEC</span>
              </div>
            </div>
          </div>

          <div class="p-8 bg-glacier-black border border-glacier-charcoal">
            <h4 class="font-display text-glacier-ice mb-6 uppercase">Transmission</h4>
            <div class="space-y-4 spec-text text-sm">
              <div class="flex justify-between">
                <span>Type:</span>
                <span>8-Speed DCT</span>
              </div>
              <div class="flex justify-between">
                <span>Drive:</span>
                <span>RWD</span>
              </div>
              <div class="flex justify-between">
                <span>Top Speed:</span>
                <span>211 MPH</span>
              </div>
              <div class="flex justify-between">
                <span>Fuel System:</span>
                <span>Direct Injection</span>
              </div>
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
export class PerformanceComponent implements OnInit {
  performanceMetrics: PerformanceMetric[] = [
    { label: '0-60 MPH', value: '2.9', unit: 'SEC', isHighlight: true },
    { label: 'Horsepower', value: '587', unit: 'HP', isHighlight: false },
    { label: 'Torque', value: '553', unit: 'NM', isHighlight: true },
    { label: 'Top Speed', value: '211', unit: 'MPH', isHighlight: false }
  ];

  ngOnInit(): void {
    // Animation logic can be added here
  }
}
