import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { EXPERIENCE } from '../../data/firm';

/** Professional experience as a vertical timeline. */
@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="bg-navy-900 py-24 sm:py-28">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <i class="fas fa-briefcase"></i> Experience
            </span>
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">A Career Built on Results</span>
            </h2>
          </div>
        }

        <ol class="relative mt-16 space-y-10 border-l border-gold-400/20 pl-8 sm:pl-12">
          @for (job of jobs; track job.firm) {
            <li class="relative">
              <span
                class="absolute -left-[2.45rem] flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/40 sm:-left-[3.45rem]"
                [class]="job.current ? 'bg-gold-400 text-navy-950' : 'bg-navy-800 text-gold-400'"
                aria-hidden="true"
              >
                <i [class]="job.icon" class="text-sm"></i>
              </span>

              <div class="rounded-2xl border border-gold-400/15 bg-navy-800/50 p-6 backdrop-blur sm:p-8">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 class="font-serif text-xl font-semibold text-white">{{ job.title }}</h3>
                    <p class="text-gold-400">{{ job.firm }}</p>
                  </div>
                  @if (job.current) {
                    <span class="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-400">Current</span>
                  }
                </div>

                <p class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-sand">
                  <span><i class="fas fa-calendar-alt mr-1.5 text-gold-500"></i>{{ job.period }}</span>
                  <span><i class="fas fa-map-marker-alt mr-1.5 text-gold-500"></i>{{ job.location }}</span>
                </p>

                <p class="mt-4 text-sm leading-relaxed text-cream/90">{{ job.description }}</p>

                <ul class="mt-4 space-y-2">
                  @for (item of job.achievements; track item) {
                    <li class="flex gap-3 text-sm text-sand">
                      <i class="fas fa-angle-right mt-1 flex-none text-gold-400" aria-hidden="true"></i>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience {
  readonly showHeading = input(true);
  protected readonly jobs = EXPERIENCE;
}
