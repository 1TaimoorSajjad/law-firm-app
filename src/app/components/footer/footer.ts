import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM, NAV_LINKS, PRACTICE_AREAS } from '../../data/firm';

/** Site footer: navigation, contact, social, copyright, and disclaimer. */
@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="border-t border-gold-400/15 bg-navy-950 text-sand">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-4">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <a routerLink="/" class="flex items-center gap-3 text-white">
              <span class="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-gold-400 to-gold-500 text-navy-950" aria-hidden="true">
                <i class="fas fa-balance-scale text-lg"></i>
              </span>
              <span class="flex flex-col leading-tight">
                <span class="font-serif text-lg font-semibold">{{ firm.shortName }}</span>
                <span class="text-[0.6rem] uppercase tracking-[0.2em] text-sand">Associates</span>
              </span>
            </a>
            <p class="mt-4 text-sm leading-relaxed">
              Expert legal counsel across Corporate, Civil, Criminal, and Family Law in
              {{ firm.location }}.
            </p>
            <div class="mt-6 flex gap-3">
              <a [href]="firm.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/20 text-sand transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950">
                <i class="fab fa-linkedin-in"></i>
              </a>
              <a [href]="'mailto:' + firm.email" aria-label="Email"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/20 text-sand transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950">
                <i class="fas fa-envelope"></i>
              </a>
              <a [href]="firm.phoneHref" aria-label="Phone"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/20 text-sand transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950">
                <i class="fas fa-phone"></i>
              </a>
            </div>
          </div>

          <!-- Navigate -->
          <nav aria-label="Footer navigation">
            <h2 class="font-serif text-base font-semibold text-white">Quick Links</h2>
            <ul class="mt-4 space-y-3 text-sm">
              @for (link of navLinks; track link.path) {
                <li>
                  <a [routerLink]="'/' + link.path" class="inline-flex items-center gap-2 transition-colors hover:text-gold-400">
                    <i class="fas fa-chevron-right text-[0.6rem] text-gold-500"></i>{{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </nav>

          <!-- Practice areas -->
          <nav aria-label="Practice areas">
            <h2 class="font-serif text-base font-semibold text-white">Practice Areas</h2>
            <ul class="mt-4 space-y-3 text-sm">
              @for (area of practiceAreas; track area.id) {
                <li>
                  <a routerLink="/practice-areas" class="inline-flex items-center gap-2 transition-colors hover:text-gold-400">
                    <i class="fas fa-chevron-right text-[0.6rem] text-gold-500"></i>{{ area.title }}
                  </a>
                </li>
              }
            </ul>
          </nav>

          <!-- Contact -->
          <div>
            <h2 class="font-serif text-base font-semibold text-white">Contact</h2>
            <address class="mt-4 space-y-3 text-sm not-italic">
              <p><a [href]="firm.phoneHref" class="inline-flex items-center gap-2 transition-colors hover:text-gold-400"><i class="fas fa-phone-alt text-gold-500"></i>{{ firm.phone }}</a></p>
              <p><a [href]="'mailto:' + firm.email" class="inline-flex items-center gap-2 transition-colors hover:text-gold-400"><i class="fas fa-envelope text-gold-500"></i>{{ firm.email }}</a></p>
              <p class="inline-flex items-center gap-2"><i class="fas fa-map-marker-alt text-gold-500"></i>{{ firm.location }}</p>
              <p class="inline-flex items-center gap-2"><i class="fas fa-clock text-gold-500"></i>Mon–Fri: 9AM – 6PM</p>
            </address>
          </div>
        </div>

        <!-- Disclaimer -->
        <div class="mt-12 rounded-md border border-gold-400/15 bg-navy-900/60 p-5 text-xs leading-relaxed text-stone">
          <strong class="text-sand">Disclaimer:</strong>
          The information on this website is for general informational purposes only and does not
          constitute legal advice. Use of this site or contact through it does not create an
          attorney–client relationship. Please do not send confidential information until such a
          relationship has been established. Prior results do not guarantee a similar outcome.
        </div>

        <div class="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gold-400/15 pt-8 text-xs sm:flex-row">
          <p>&copy; {{ year }} {{ firm.name }}. All rights reserved.</p>
          <p>{{ firm.principal }} — {{ firm.principalTitle }}</p>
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
}
