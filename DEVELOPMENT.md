# Development Guide - Cars Showcase Angular

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Watch mode for development
npm run watch
```

## Project Architecture

### Component Structure

Each component follows Angular best practices:
- **Standalone components** (Angular 18+)
- **Reactive forms** with RxJS
- **Type-safe** TypeScript
- **Reusable** service layer

### Services

**ScrollService** (`src/app/services/scroll.service.ts`)
- Tracks scroll position
- Emits scroll progress (0-100%)
- Provides scroll-to-element functionality

### Styling

**Global Styles** (`src/styles.scss`)
- Tailwind CSS base layer
- Custom animations
- Glacier Steel color system
- Typography system

**Component Styles**
- Scoped SCSS in component files
- Tailwind utilities for responsive design
- CSS animations for smooth transitions

## Adding Features

### Add a New Section

1. Create component directory:
   ```bash
   mkdir src/app/components/my-section
   ```

2. Create component file:
   ```typescript
   // my-section.component.ts
   import { Component } from '@angular/core';
   import { CommonModule } from '@angular/common';

   @Component({
     selector: 'app-my-section',
     standalone: true,
     imports: [CommonModule],
     template: `<section>My Section</section>`,
     styles: []
   })
   export class MySectionComponent {}
   ```

3. Import in `app.component.ts`:
   ```typescript
   import { MySectionComponent } from './components/my-section/my-section.component';

   @Component({
     imports: [MySectionComponent],
     // ...
   })
   export class AppComponent {}
   ```

### Add Animations

Use Angular's animation API:

```typescript
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  animations: [
    trigger('fadeIn', [
      state('in', style({ opacity: 1 })),
      transition(':enter', [
        style({ opacity: 0 }),
        animate('600ms cubic-bezier(0.23, 1, 0.32, 1)')
      ])
    ])
  ]
})
export class MyComponent {}
```

### Add Services

Create service in `src/app/services/`:

```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MyService {
  private dataSubject = new BehaviorSubject<any>(null);
  public data$: Observable<any> = this.dataSubject.asObservable();

  getData(): any {
    return this.dataSubject.value;
  }
}
```

## Styling Guide

### Colors

Use CSS variables defined in `src/styles.scss`:

```scss
// In component styles
color: var(--color-ice);
background-color: var(--color-black);
```

Or Tailwind classes:

```html
<div class="text-glacier-ice bg-glacier-black">
  Content
</div>
```

### Typography

```html
<!-- Display heading -->
<h1 class="font-display text-display-xl text-glacier-ice">Title</h1>

<!-- Body text -->
<p class="text-base text-glacier-charcoal">Content</p>

<!-- Spec text -->
<span class="spec-text">587 HP</span>
```

### Responsive Design

```html
<!-- Mobile-first approach -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  <!-- Responsive columns -->
</div>
```

## Performance Tips

1. **Use OnPush Change Detection**
   ```typescript
   @Component({
     changeDetection: ChangeDetectionStrategy.OnPush
   })
   ```

2. **Lazy Load Images**
   ```html
   <img loading="lazy" src="..." />
   ```

3. **Unsubscribe from Observables**
   ```typescript
   private destroy$ = new Subject<void>();

   ngOnInit() {
     this.service.data$.pipe(
       takeUntil(this.destroy$)
     ).subscribe(...);
   }

   ngOnDestroy() {
     this.destroy$.next();
   }
   ```

4. **Use TrackBy in *ngFor**
   ```typescript
   trackByFn(index: number, item: any) {
     return item.id;
   }
   ```

## Testing

### Unit Tests

```bash
ng test
```

### E2E Tests

```bash
ng e2e
```

## Deployment Checklist

- [ ] Run `npm run build`
- [ ] Test production build locally: `npm run preview`
- [ ] Check bundle size: `ng build --stats-json`
- [ ] Verify all links work
- [ ] Test on multiple browsers
- [ ] Check mobile responsiveness
- [ ] Validate accessibility
- [ ] Set up analytics
- [ ] Configure CDN/caching
- [ ] Set up error monitoring

## Environment Variables

Create `.env` file in project root:

```
NG_APP_API_URL=https://api.example.com
NG_APP_ENV=production
```

Access in code:

```typescript
const apiUrl = process.env['NG_APP_API_URL'];
```

## Troubleshooting

### Port Already in Use

```bash
ng serve --port 4201
```

### Clear Cache

```bash
rm -rf node_modules/.cache
npm install
```

### Build Issues

```bash
npm run build --configuration development
```

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [RxJS](https://rxjs.dev)
- [TypeScript](https://www.typescriptlang.org)

## Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/my-feature`
4. Create Pull Request

## Code Style

- Use TypeScript strict mode
- Follow Angular style guide
- Use Prettier for formatting
- Lint with ESLint

---

Happy coding! 🚀
