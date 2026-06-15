import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private scrollProgressSubject = new BehaviorSubject<number>(0);
  public scrollProgress$: Observable<number> = this.scrollProgressSubject.asObservable();

  private scrollPositionSubject = new BehaviorSubject<number>(0);
  public scrollPosition$: Observable<number> = this.scrollPositionSubject.asObservable();

  constructor() {
    this.initializeScrollListener();
  }

  private initializeScrollListener(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
        
        this.scrollProgressSubject.next(progress);
        this.scrollPositionSubject.next(scrolled);
      });
    }
  }

  getScrollProgress(): number {
    return this.scrollProgressSubject.value;
  }

  getScrollPosition(): number {
    return this.scrollPositionSubject.value;
  }

  scrollToElement(element: HTMLElement): void {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
