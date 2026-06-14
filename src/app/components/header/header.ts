import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FIRM, NAV_LINKS } from '../../data/firm';

/**
 * Fixed top navigation. Turns from transparent to solid on scroll, collapses
 * to a toggle menu on mobile, and links to in-page section anchors.
 */
@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 bg-brand-900 backdrop-blur transition-all duration-300"
      [class.shadow-lg]="scrolled()"
      [class.py-2]="scrolled()"
      [class.py-4]="!scrolled()"
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <!-- Logo / wordmark -->
        <a
          routerLink="/"
          class="flex items-center gap-3 text-white"
          [attr.aria-label]="firm.name + ' — home'"
        >
          <span
            class="flex h-10 w-10 items-center justify-center rounded-sm border border-gold-400 font-serif text-lg font-bold text-gold-400"
            aria-hidden="true"
          >
            C<span class="text-white">H</span>
          </span>
          <span class="flex flex-col leading-tight">
            <span class="font-serif text-lg font-semibold tracking-wide sm:text-xl">{{
              firm.shortName
            }}</span>
            <span class="text-[0.65rem] uppercase tracking-[0.2em] text-brand-200">LLP · Attorneys at Law</span>
          </span>
        </a>

        <!-- Desktop nav -->
        <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="'/' + link.path"
              routerLinkActive="text-gold-400"
              [routerLinkActiveOptions]="{ exact: link.path === '' }"
              class="text-sm font-medium text-brand-100 transition-colors hover:text-gold-400"
              >{{ link.label }}</a
            >
          }
          <a
            routerLink="/contact"
            class="rounded-sm bg-gold-400 px-5 py-2.5 text-sm font-semibold text-brand-950 shadow transition-colors hover:bg-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
          >
            Schedule Consultation
          </a>
        </nav>

        <!-- Mobile toggle -->
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-sm p-2 text-white transition-colors hover:bg-brand-800 lg:hidden"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          (click)="toggleMenu()"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            @if (menuOpen()) {
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            } @else {
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            }
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      @if (menuOpen()) {
        <nav
          id="mobile-menu"
          class="border-t border-brand-800 bg-brand-900 px-4 pb-6 pt-2 lg:hidden"
          aria-label="Primary mobile"
        >
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="'/' + link.path"
              routerLinkActive="bg-brand-800 text-gold-400"
              [routerLinkActiveOptions]="{ exact: link.path === '' }"
              class="block rounded-sm px-3 py-3 text-base font-medium text-brand-100 transition-colors hover:bg-brand-800 hover:text-gold-400"
              (click)="closeMenu()"
              >{{ link.label }}</a
            >
          }
          <a
            routerLink="/contact"
            class="mt-3 block rounded-sm bg-gold-400 px-3 py-3 text-center text-base font-semibold text-brand-950"
            (click)="closeMenu()"
          >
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
