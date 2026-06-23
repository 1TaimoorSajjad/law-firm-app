import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FIRM, NAV_LINKS } from '../../data/firm';

/**
 * Fixed top navigation. Gains a solid glass background on scroll, collapses to
 * a toggle menu on mobile, and highlights the active route.
 */
@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
      [class]="scrolled() || menuOpen()
        ? 'border-gold-400/20 bg-navy-950/90 backdrop-blur-md shadow-lg ' + (scrolled() ? 'py-2' : 'py-4')
        : 'border-transparent py-4'"
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <!-- Logo / wordmark -->
        <a
          routerLink="/"
          class="flex items-center gap-3 text-white"
          [attr.aria-label]="firm.name + ' — home'"
        >
          <span
            class="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-gold-400 to-gold-500 text-navy-950"
            aria-hidden="true"
          >
            <i class="fas fa-balance-scale text-lg"></i>
          </span>
          <span class="flex flex-col leading-tight">
            <span class="font-serif text-lg font-semibold tracking-wide sm:text-xl">{{ firm.shortName }}</span>
            <span class="text-[0.6rem] uppercase tracking-[0.2em] text-sand">Associates · Advocates</span>
          </span>
        </a>

        <!-- Desktop nav -->
        <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="'/' + link.path"
              routerLinkActive="text-gold-400"
              [routerLinkActiveOptions]="{ exact: link.path === '' }"
              class="text-sm font-medium text-cream transition-colors hover:text-gold-400"
              >{{ link.label }}</a
            >
          }
          <a
            routerLink="/contact"
            class="inline-flex items-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            <i class="fas fa-phone-alt text-xs"></i>
            Schedule Consultation
          </a>
        </nav>

        <!-- Mobile toggle -->
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-md p-2 text-white transition-colors hover:bg-navy-800 lg:hidden"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          (click)="toggleMenu()"
        >
          <i class="fas text-xl" [class]="menuOpen() ? 'fa-times' : 'fa-bars'" aria-hidden="true"></i>
        </button>
      </div>

      <!-- Mobile menu -->
      @if (menuOpen()) {
        <nav
          id="mobile-menu"
          class="border-t border-gold-400/15 bg-navy-950/95 px-4 pb-6 pt-2 backdrop-blur-md lg:hidden"
          aria-label="Primary mobile"
        >
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="'/' + link.path"
              routerLinkActive="bg-navy-800 text-gold-400"
              [routerLinkActiveOptions]="{ exact: link.path === '' }"
              class="block rounded-md px-3 py-3 text-base font-medium text-cream transition-colors hover:bg-navy-800 hover:text-gold-400"
              (click)="closeMenu()"
              >{{ link.label }}</a
            >
          }
          <a
            routerLink="/contact"
            class="mt-3 flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-3 py-3 text-center text-base font-semibold text-navy-950"
            (click)="closeMenu()"
          >
            <i class="fas fa-phone-alt text-sm"></i>
            Schedule Consultation
          </a>
        </nav>
      }
    </header>
  `,
})
export class Header {
  protected readonly firm = FIRM;
  protected readonly navLinks = NAV_LINKS;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
