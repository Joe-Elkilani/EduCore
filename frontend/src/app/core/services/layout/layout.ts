import { Service, signal } from '@angular/core';

@Service()
export class Layout {
  readonly collapsed = signal(false);
  readonly mobileOpen = signal(false);

  private isMobile(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(max-width: 767.98px)').matches;
  }

  toggle(): void {
    if (this.isMobile()) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.collapsed.update((v) => !v);
    }
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
  }
}
