import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { CtaBand } from '../components/cta-band/cta-band';
import { CAREERS, FIRM } from '../data/firm';

/** Careers: no listed openings, just an invitation to email a CV. */
@Component({
  selector: 'app-careers-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, CtaBand],
  template: `
    <app-page-banner title="Careers" [subtitle]="careers.subtitle" />

    <section class="bg-navy-950 py-24 sm:py-28">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
            <i class="fas fa-user-tie"></i> Join Us
          </span>
          <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
            <span class="text-gradient-gold">{{ careers.heading }}</span>
          </h2>
          <p class="mt-4 text-lg leading-relaxed text-sand">{{ careers.intro }}</p>
        </div>

        <div class="mt-14 rounded-2xl border border-gold-400/15 bg-navy-800/50 p-6 backdrop-blur sm:p-10">
          <div class="grid gap-10 md:grid-cols-2">
            <div>
              <h3 class="flex items-center gap-2 font-serif text-xl font-semibold text-white">
                <i class="fas fa-file-alt text-gold-400"></i> Send Your CV
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-cream/90">
                Email your CV to
                <a [href]="mailto" class="font-medium text-gold-300 underline-offset-4 hover:underline">{{ firm.email }}</a>
                with a short note about yourself.
              </p>
              <a
                [href]="mailto"
                class="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <i class="fas fa-paper-plane"></i> Email Your CV
              </a>
            </div>

            <div>
              <h3 class="flex items-center gap-2 font-serif text-xl font-semibold text-white">
                <i class="fas fa-list-ul text-gold-400"></i> In Your Email
              </h3>
              <ul class="mt-4 space-y-3">
                @for (item of careers.include; track item) {
                  <li class="flex gap-3 text-sm text-sand">
                    <i class="fas fa-angle-right mt-1 flex-none text-gold-400" aria-hidden="true"></i>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
})
export class CareersPage {
  protected readonly firm = FIRM;
  protected readonly careers = CAREERS;
  protected readonly mailto = `mailto:${FIRM.email}?subject=${encodeURIComponent(CAREERS.emailSubject)}`;
}
