import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM, OFFICE_HOURS, PRACTICE_AREAS } from '../../data/firm';

/**
 * Home hero: what the firm does and where, the practice areas at a glance,
 * the ways to book a consultation, and an office card with address and hours.
 */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="home" class="relative overflow-hidden bg-navy-950">
      <div
        class="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
        aria-hidden="true"
      ></div>
      <div
        class="absolute inset-0 opacity-30"
        style="background-image: radial-gradient(circle at 18% 28%, rgba(201,168,76,0.28), transparent 42%), radial-gradient(circle at 82% 72%, rgba(28,48,82,0.6), transparent 48%);"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-36 sm:px-6 lg:px-8 lg:pb-28 lg:pt-44">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- What the firm does -->
          <div class="animate-fade-in-up lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {{ firm.tagline }}
            </p>

            <h1 class="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Legal advice and representation for individuals, families and businesses in
              {{ firm.jurisdiction }}
            </h1>

            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-cream/90">
              {{ firm.name }} advises clients and appears before the District Courts and the High
              Court in civil, corporate &amp; commercial, criminal and family matters.
            </p>

            <ul class="mt-6 flex flex-wrap gap-2" aria-label="Practice areas">
              @for (area of practiceAreas; track area.id) {
                <li>
                  <a
                    routerLink="/practice-areas"
                    class="inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-navy-800/50 px-3.5 py-1.5 text-sm text-cream transition-colors hover:border-gold-400/60 hover:text-gold-300"
                  >
                    <i [class]="area.icon" class="text-xs text-gold-400" aria-hidden="true"></i>
                    {{ area.title }}
                  </a>
                </li>
              }
            </ul>

            <div class="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                routerLink="/contact"
                class="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-4 text-base font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                <i class="fas fa-calendar-check" aria-hidden="true"></i>
                Book a Consultation
              </a>
              <a
                [href]="firm.whatsappHref"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-7 py-4 text-base font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <i class="fab fa-whatsapp" aria-hidden="true"></i>
                WhatsApp
              </a>
              <a
                [href]="firm.phoneHref"
                class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-7 py-4 text-base font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <i class="fas fa-phone-alt" aria-hidden="true"></i>
                {{ firm.phone }}
              </a>
            </div>
          </div>

          <!-- Office card -->
          <aside
            class="rounded-2xl border border-gold-400/20 bg-navy-800/60 p-7 shadow-2xl shadow-black/30 backdrop-blur lg:col-span-5"
            aria-labelledby="hero-office-heading"
          >
            <h2 id="hero-office-heading" class="font-serif text-xl font-semibold text-white">
              Visit our office
            </h2>

            <address class="mt-5 space-y-4 text-sm not-italic">
              <p class="flex gap-3">
                <i class="fas fa-map-marker-alt mt-1 w-4 text-gold-400" aria-hidden="true"></i>
                <span>
                  <span class="block text-cream">{{ firm.addressLine }}</span>
                  <a [href]="firm.mapLink" target="_blank" rel="noopener" class="text-gold-400 hover:text-gold-300">
                    Get directions
                  </a>
                </span>
              </p>
              <p class="flex gap-3">
                <i class="fas fa-phone-alt mt-1 w-4 text-gold-400" aria-hidden="true"></i>
                <a [href]="firm.phoneHref" class="text-cream hover:text-gold-300">{{ firm.phone }}</a>
              </p>
              <p class="flex gap-3">
                <i class="fas fa-envelope mt-1 w-4 text-gold-400" aria-hidden="true"></i>
                <a [href]="'mailto:' + firm.email" class="break-all text-cream hover:text-gold-300">{{ firm.email }}</a>
              </p>
            </address>

            <div class="mt-6 border-t border-gold-400/15 pt-5">
              <h3 class="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sand">
                <i class="fas fa-clock text-gold-400" aria-hidden="true"></i> Office hours
              </h3>
              <dl class="mt-3 space-y-1.5 text-sm">
                @for (slot of hours; track slot.day) {
                  <div class="flex justify-between gap-4">
                    <dt class="text-sand">{{ slot.day }}</dt>
                    <dd [class]="slot.closed ? 'text-gold-400' : 'text-cream'">{{ slot.time }}</dd>
                  </div>
                }
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly firm = FIRM;
  protected readonly hours = OFFICE_HOURS;
  protected readonly practiceAreas = PRACTICE_AREAS;
}
