# Cars Showcase - Premium Automotive Landing Page

A premium, fully animated cars showcase landing page built with **Angular 18**, **Tailwind CSS**, and the **Glacier Steel** design system. Features scroll-driven animations, dark alpine technical theme, and a black/ice/lime color palette.

## Design Philosophy: Glacier Steel

- **Dark Alpine Technical Theme**: Inspired by high-altitude ski resort aesthetics with crystalline clarity
- **Color System**: Black foundation (#0a0a0a), Ice Blue (#00d9ff), and Lime Green (#00ff00)
- **Typography**: Bold condensed fonts (Bebas Neue) for headlines, clean sans-serif for body text
- **Visual Elements**: Dotted background texture, minimal shadows, strategic blur effects
- **Animations**: Scroll-driven reveals, smooth transitions, performance-focused micro-interactions

## Features

✨ **4 Main Sections**:
1. **Hero Section** - Dramatic alpine landscape with CTA
2. **Performance Section** - Technical specs with interactive charts
3. **Gallery Section** - Product showcase with hover effects
4. **CTA Section** - Call-to-action with newsletter signup

🎨 **Design Elements**:
- Scroll progress indicator
- Smooth scroll animations
- Hover state effects with glow
- Responsive grid layouts
- Performance metrics visualization
- Featured product section

⚡ **Technical Stack**:
- Angular 18 (Standalone Components)
- Tailwind CSS 4
- TypeScript 5.4
- SCSS for advanced styling
- RxJS for reactive state management

## Project Structure

```
cars-showcase-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero/
│   │   │   ├── performance/
│   │   │   ├── gallery/
│   │   │   └── cta/
│   │   ├── services/
│   │   │   └── scroll.service.ts
│   │   └── app.component.ts
│   ├── styles.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Steps

1. **Clone or download the project**
   ```bash
   cd cars-showcase-angular
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:4200`

4. **Build for production**
   ```bash
   npm run build
   ```
   Output will be in `dist/cars-showcase`

## Development

### Adding New Sections

1. Create a new component in `src/app/components/`
2. Import it as a standalone component in `app.component.ts`
3. Add it to the main template

### Customizing Colors

Edit the CSS variables in `src/styles.scss`:
```scss
--color-black: #0a0a0a;
--color-ice: #00d9ff;
--color-lime: #00ff00;
```

### Modifying Tailwind Theme

Update `tailwind.config.js` to add custom utilities or extend the theme.

## Performance Metrics

The Performance section displays:
- **0-60 MPH**: 2.9 seconds
- **Horsepower**: 587 HP
- **Torque**: 553 NM
- **Top Speed**: 211 MPH

Power delivery chart with interactive visualization showing HP and torque curves.

## Scroll Animations

The `ScrollService` tracks scroll position and progress:
- Scroll progress bar at the top
- Section fade-in animations
- Staggered element reveals

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Deployment

### Vercel
```bash
npm run build
# Deploy dist/cars-showcase folder
```

### Netlify
```bash
npm run build
# Drag and drop dist/cars-showcase folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist/cars-showcase /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Customization Guide

### Change Hero Background
Edit `src/app/components/hero/hero.component.ts`:
```typescript
[style.backgroundImage]="'url(YOUR_IMAGE_URL)'"
```

### Update Performance Metrics
Modify the `performanceMetrics` array in `src/app/components/performance/performance.component.ts`

### Add More Gallery Items
Extend the `carGallery` array in `src/app/components/gallery/gallery.component.ts`

## Animation Timing

- **Entrance animations**: 600ms
- **Hover effects**: 200-300ms
- **Transitions**: 300ms
- **Scroll progress**: 300ms

All animations respect `prefers-reduced-motion` for accessibility.

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Reduced motion support

## Performance Optimization

- Lazy loading for images
- CSS-based animations (GPU accelerated)
- Minimal JavaScript overhead
- Optimized bundle size

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please create an issue or contact the development team.

---

**Glacier Steel Design System** - Where precision meets performance.
