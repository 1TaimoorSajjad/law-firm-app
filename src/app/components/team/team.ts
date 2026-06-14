import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import { ATTORNEYS, PRACTICE_AREAS } from '../../data/firm';

/**
 * Attorney profiles with a practice-area filter. Filtering is pure client-side
 * state driven by a signal; the visible list is a computed derivation.
 */
@Component({
  selector: 'app-team',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="team" class="bg-brand-50 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Our People</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Meet the Team
            </h2>
            <p class="mt-4 text-lg text-brand-600">
              Seasoned advocates, each dedicated to a focused area of the law.
            </p>
          </div>
        }

        <!-- Filter -->
        <div class="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter attorneys by practice area">
          <button
            type="button"
            class="rounded-full px-4 py-2 text-sm font-medium transition-colors"
            [class]="selected() === 'all'
              ? 'bg-brand-900 text-white'
              : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-100'"
            [attr.aria-pressed]="selected() === 'all'"
            (click)="select('all')"
          >
            All Attorneys
          </button>
          @for (area of practiceAreas; track area.id) {
            <button
              type="button"
              class="rounded-full px-4 py-2 text-sm font-medium transition-colors"
              [class]="selected() === area.id
                ? 'bg-brand-900 text-white'
                : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-100'"
              [attr.aria-pressed]="selected() === area.id"
              (click)="select(area.id)"
            >
              {{ area.title }}
            </button>
          }
        </div>

        <ul class="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          @for (attorney of visibleAttorneys(); track attorney.id) {
            <li class="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-brand-100 transition-shadow hover:shadow-xl">
              <div class="aspect-[4/5] overflow-hidden bg-brand-100">
                <img
                  [src]="attorney.image"
                  [alt]="'Portrait of ' + attorney.name"
                  class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                  width="480"
                  height="600"
                />
              </div>
              <div class="p-6">
                <h3 class="font-serif text-xl font-semibold text-brand-900">{{ attorney.name }}</h3>
                <p class="text-sm font-semibold uppercase tracking-wide text-gold-600">{{ attorney.title }}</p>
                <ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Specializations">
                  @for (areaId of attorney.practiceAreas; track areaId) {
                    <li class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                      {{ areaTitle(areaId) }}
                    </li>
                  }
                </ul>
                <p class="mt-4 text-sm leading-relaxed text-brand-600">{{ attorney.bio }}</p>
                <p class="mt-4 border-t border-brand-100 pt-3 text-xs text-brand-500">{{ attorney.barAdmission }}</p>
              </div>
            </li>
          } @empty {
            <li class="col-span-full py-12 text-center text-brand-500">
              No attorneys match that practice area yet.
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Team {
  /** Show the centered section heading (suppressed when a page banner titles the page). */
  readonly showHeading = input(true);
  protected readonly practiceAreas = PRACTICE_AREAS;
  protected readonly selected = signal<string>('all');

  protected readonly visibleAttorneys = computed(() => {
    const area = this.selected();
    if (area === 'all') return ATTORNEYS;
    return ATTORNEYS.filter((a) => a.practiceAreas.includes(area));
  });

  private readonly areaTitles = new Map(PRACTICE_AREAS.map((a) => [a.id, a.title]));

  protected select(area: string): void {
    this.selected.set(area);
  }

  protected areaTitle(id: string): string {
    return this.areaTitles.get(id) ?? id;
  }
}
