import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TESTIMONIALS } from '../../data/firm';

/**
 * Client testimonials / case results as an accessible carousel. One card shows
 * at a time on small screens; controls and dots advance the active slide.
 */
@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="results" class="bg-white py-24 sm:py-28">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">In Their Words</p>
          <h2 class="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
            Client Results &amp; Testimonials
          </h2>
          <p class="mt-4 text-lg text-brand-600">
            Outcomes that speak to our commitment. Client identities withheld where confidentiality applies.
          </p>
        </div>

        <div class="relative mt-16">
          <figure class="rounded-2xl bg-brand-50 p-8 ring-1 ring-brand-100 sm:p-12">
            <svg class="h-10 w-10 text-gold-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 7C6.5 7 5 9.5 5 12.5V17h5v-5H7.5c0-1.5.5-3 2-3V7zm9 0c-3 0-4.5 2.5-4.5 5.5V17h5v-5H16c0-1.5.5-3 2-3V7z" />
            </svg>
            <blockquote class="mt-6">
              <p class="font-serif text-xl leading-relaxed text-brand-900 sm:text-2xl">
                “{{ active().quote }}”
              </p>
            </blockquote>
            <figcaption class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span class="font-semibold text-brand-900">{{ active().attribution }}</span>
              <span class="h-4 w-px bg-brand-300" aria-hidden="true"></span>
              <span class="text-sm text-brand-600">{{ active().matter }}</span>
              @if (active().result) {
                <span class="rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold text-gold-400">
                  {{ active().result }}
                </span>
              }
            </figcaption>
          </figure>

          <!-- Controls -->
          <div class="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              class="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-brand-200 text-brand-700 transition-colors hover:bg-brand-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              aria-label="Previous testimonial"
              (click)="prev()"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div class="flex gap-2" role="tablist" aria-label="Select testimonial">
              @for (t of testimonials; track t.id; let i = $index) {
                <button
                  type="button"
                  class="h-2.5 rounded-full transition-all"
                  [class]="i === index() ? 'w-8 bg-brand-900' : 'w-2.5 bg-brand-300 hover:bg-brand-400'"
                  [attr.aria-selected]="i === index()"
                  [attr.aria-label]="'Testimonial ' + (i + 1)"
                  role="tab"
                  (click)="go(i)"
                ></button>
              }
            </div>

            <button
              type="button"
              class="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-brand-200 text-brand-700 transition-colors hover:bg-brand-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              aria-label="Next testimonial"
              (click)="next()"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Testimonials {
  protected readonly testimonials = TESTIMONIALS;
  protected readonly index = signal(0);
  protected readonly active = computed(() => this.testimonials[this.index()]);

  protected go(i: number): void {
    this.index.set(i);
  }

  protected next(): void {
    this.index.update((i) => (i + 1) % this.testimonials.length);
  }

  protected prev(): void {
    this.index.update((i) => (i - 1 + this.testimonials.length) % this.testimonials.length);
  }
}
