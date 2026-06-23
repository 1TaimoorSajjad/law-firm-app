import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { EDUCATION } from '../../data/firm';

/** Academic background as a card grid. */
@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="bg-navy-950 py-24 sm:py-28">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <i class="fas fa-graduation-cap"></i> Education
            </span>
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Academic Foundation</span>
            </h2>
          </div>
        }

        <ul class="grid gap-6 sm:grid-cols-2" [class.mt-16]="showHeading()">
          @for (degree of degrees; track degree.degree + degree.period) {
            <li
              class="flex flex-col rounded-2xl border bg-navy-800/50 p-7 backdrop-blur transition-all hover:-translate-y-1"
              [class]="degree.highlight ? 'border-gold-400/40' : 'border-gold-400/15 hover:border-gold-400/40'"
            >
              <div class="flex items-start justify-between gap-4">
                <span
                  class="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-500/10 text-gold-400"
                  aria-hidden="true"
                >
                  <i [class]="degree.icon" class="text-xl"></i>
                </span>
                <span class="rounded-full border border-gold-400/20 px-3 py-1 text-xs font-medium text-sand">
                  {{ degree.level }}
                </span>
              </div>

              <h3 class="mt-5 font-serif text-xl font-semibold text-white">
                {{ degree.degree }} <span class="text-gold-400">— {{ degree.field }}</span>
              </h3>
              <p class="mt-1 text-sm font-medium text-cream">{{ degree.institution }}</p>
              <p class="mt-1 flex flex-wrap gap-x-4 text-sm text-sand">
                <span><i class="fas fa-calendar-alt mr-1.5 text-gold-500"></i>{{ degree.period }}</span>
                <span><i class="fas fa-map-marker-alt mr-1.5 text-gold-500"></i>{{ degree.location }}</span>
              </p>
              <p class="mt-4 text-sm leading-relaxed text-sand">{{ degree.details }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Education {
  readonly showHeading = input(true);
  protected readonly degrees = EDUCATION;
}
