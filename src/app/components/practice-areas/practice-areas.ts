import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRACTICE_AREAS } from '../../data/firm';

/** Responsive card grid presenting the firm's areas of practice. */
@Component({
  selector: 'app-practice-areas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="practice-areas" class="bg-navy-900 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Practice areas</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">What we can help with</span>
            </h2>
            <p class="mt-4 text-lg text-sand">
              Advice and court representation for individuals, families and businesses in four areas of law.
            </p>
          </div>
        }

        <ul class="grid gap-8 lg:grid-cols-2" [class.mt-16]="showHeading()">
          @for (area of practiceAreas; track area.id) {
            <li
              class="group relative flex flex-col rounded-2xl border border-gold-400/15 bg-navy-800/60 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:shadow-2xl hover:shadow-black/40"
            >
              <span
                class="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-500/10 text-gold-400 transition-colors group-hover:from-gold-400 group-hover:to-gold-500 group-hover:text-navy-950"
                aria-hidden="true"
              >
                <i [class]="area.icon" class="text-2xl"></i>
              </span>

              <p class="text-xs font-semibold uppercase tracking-[0.15em] text-gold-500">{{ area.subtitle }}</p>
              <h3 class="mt-1 font-serif text-2xl font-semibold text-white">{{ area.title }}</h3>
              <p class="mt-3 text-sm leading-relaxed text-sand">{{ area.description }}</p>

              <ul class="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                @for (service of area.services; track service) {
                  <li class="flex items-center gap-2 text-sm text-cream">
                    <i class="fas fa-check text-xs text-gold-400" aria-hidden="true"></i>
                    {{ service }}
                  </li>
                }
              </ul>

              <a
                routerLink="/contact"
                class="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
              >
                Discuss your matter
                <i class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
                <span class="sr-only">regarding {{ area.title }}</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class PracticeAreas {
  /** Show the centered section heading (suppressed when a page banner titles the page). */
  readonly showHeading = input(true);
  protected readonly practiceAreas = PRACTICE_AREAS;
}
