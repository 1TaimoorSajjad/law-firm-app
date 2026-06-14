import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRACTICE_AREAS } from '../../data/firm';

/** Responsive card grid presenting the firm's areas of practice. */
@Component({
  selector: 'app-practice-areas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="practice-areas" class="bg-white py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">What We Do</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Practice Areas
            </h2>
            <p class="mt-4 text-lg text-brand-600">
              Focused expertise across the disciplines that matter most to businesses and families.
            </p>
          </div>
        }

        <ul class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" [class.mt-16]="showHeading()">
          @for (area of practiceAreas; track area.id) {
            <li
              class="group relative flex flex-col rounded-lg border border-brand-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl"
            >
              <span
                class="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-md bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-900 group-hover:text-gold-400"
                aria-hidden="true"
              >
                <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
                  <path stroke-linecap="round" stroke-linejoin="round" [attr.d]="area.icon" />
                </svg>
              </span>
              <h3 class="font-serif text-xl font-semibold text-brand-900">{{ area.title }}</h3>
              <p class="mt-3 flex-1 text-sm leading-relaxed text-brand-600">{{ area.description }}</p>
              <a
                routerLink="/contact"
                class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-gold-500"
              >
                Learn More
                <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <span class="sr-only">about {{ area.title }}</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class PracticeAreas {
  /** Show the centered section heading (suppressed when a page banner already titles the page). */
  readonly showHeading = input(true);
  protected readonly practiceAreas = PRACTICE_AREAS;
}
