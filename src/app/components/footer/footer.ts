import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM, NAV_LINKS, PRACTICE_AREAS } from '../../data/firm';

/** Site footer: navigation, contact, social, copyright, and disclaimer. */
@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="bg-brand-950 text-brand-300">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-4">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <a routerLink="/" class="flex items-center gap-3 text-white">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-sm border border-gold-400 font-serif text-lg font-bold text-gold-400"
                aria-hidden="true"
              >
                C<span class="text-white">H</span>
              </span>
              <span class="font-serif text-lg font-semibold">{{ firm.shortName }}</span>
            </a>
            <p class="mt-4 text-sm leading-relaxed">
              {{ firm.tagline }} for {{ firm.jurisdiction }} — trusted counsel for businesses and
              families for over four decades.
            </p>
            <div class="mt-6 flex gap-3">
              @for (social of socials; track social.label) {
                <a
                  [href]="social.href"
                  [attr.aria-label]="social.label"
                  class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-brand-200 transition-colors hover:bg-gold-400 hover:text-brand-950"
                >
                  <svg class="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path [attr.d]="social.icon" />
                  </svg>
                </a>
              }
            </div>
          </div>

          <!-- Navigate -->
          <nav aria-label="Footer navigation">
            <h2 class="text-sm font-semibold uppercase tracking-wider text-white">Navigate</h2>
            <ul class="mt-4 space-y-3 text-sm">
              @for (link of navLinks; track link.path) {
                <li>
                  <a [routerLink]="'/' + link.path" class="transition-colors hover:text-gold-400">{{ link.label }}</a>
                </li>
              }
            </ul>
          </nav>

          <!-- Practice areas -->
          <nav aria-label="Practice areas">
            <h2 class="text-sm font-semibold uppercase tracking-wider text-white">Practice Areas</h2>
            <ul class="mt-4 space-y-3 text-sm">
              @for (area of practiceAreas; track area.id) {
                <li>
                  <a routerLink="/practice-areas" class="transition-colors hover:text-gold-400">{{ area.title }}</a>
                </li>
              }
            </ul>
          </nav>

          <!-- Contact -->
          <div>
            <h2 class="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
            <address class="mt-4 space-y-3 text-sm not-italic">
              <p>
                {{ firm.address.line1 }}, {{ firm.address.line2 }}<br />
                {{ firm.address.city }}, {{ firm.address.state }} {{ firm.address.zip }}
              </p>
              <p>
                <a [href]="'tel:' + firm.phone" class="transition-colors hover:text-gold-400">{{ firm.phone }}</a>
              </p>
              <p>
                <a [href]="'mailto:' + firm.email" class="transition-colors hover:text-gold-400">{{ firm.email }}</a>
              </p>
            </address>
          </div>
        </div>

        <!-- Confidentiality disclaimer -->
        <div class="mt-12 rounded-md border border-brand-800 bg-brand-900/50 p-5 text-xs leading-relaxed text-brand-400">
          <strong class="text-brand-200">Disclaimer:</strong>
          The information on this website is for general informational purposes only and does not
          constitute legal advice. Use of this site or contact through it does not create an
          attorney–client relationship. Please do not send confidential information until such a
          relationship has been established in writing. Prior results do not guarantee a similar
          outcome. Attorney advertising.
        </div>

        <div class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-brand-800 pt-8 text-xs sm:flex-row">
          <p>&copy; {{ year }} {{ firm.name }}. All rights reserved.</p>
          <ul class="flex gap-6">
            <li><a href="#" class="transition-colors hover:text-gold-400">Privacy Policy</a></li>
            <li><a href="#" class="transition-colors hover:text-gold-400">Terms of Use</a></li>
            <li><a href="#" class="transition-colors hover:text-gold-400">Accessibility</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly firm = FIRM;
  protected readonly navLinks = NAV_LINKS;
  protected readonly practiceAreas = PRACTICE_AREAS;
  protected readonly year = new Date().getFullYear();

  protected readonly socials = [
    {
      label: 'LinkedIn',
      href: '#',
      icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 17V10.3H6.1V17h2.24zM7.22 9.27a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6zM18 17v-3.67c0-1.96-1.05-2.87-2.45-2.87-1.13 0-1.63.62-1.91 1.06v-.91H11.4c.03.63 0 6.39 0 6.39h2.24v-3.57c0-.2.01-.4.07-.54.16-.4.52-.81 1.13-.81.8 0 1.12.6 1.12 1.5V17H18z',
    },
    {
      label: 'X (Twitter)',
      href: '#',
      icon: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12L17.08 19.77z',
    },
    {
      label: 'Facebook',
      href: '#',
      icon: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z',
    },
  ];
}
