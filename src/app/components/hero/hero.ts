import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../data/firm';

/** Full-height hero banner with headline, supporting copy, and CTAs. */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section
      id="home"
      class="relative flex min-h-screen items-center overflow-hidden bg-brand-950"
    >
      <!-- Layered gradient + subtle pattern stand in for a photographic backdrop. -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800"
        aria-hidden="true"
      ></div>
      <div
        class="absolute inset-0 opacity-20"
        style="background-image: radial-gradient(circle at 20% 30%, rgba(212,175,55,0.25), transparent 40%), radial-gradient(circle at 85% 70%, rgba(159,179,200,0.15), transparent 45%);"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div class="max-w-3xl animate-fade-in-up">
          <p class="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold-400">
            <span class="h-px w-10 bg-gold-400" aria-hidden="true"></span>
            {{ firm.name }}
          </p>
          <h1 class="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Experienced Legal Representation for
            <span class="text-gold-400">{{ firm.jurisdiction }}</span>
          </h1>
          <p class="mt-6 max-w-2xl text-lg leading-relaxed text-brand-100">
            For over four decades, businesses and families have trusted us to navigate their most
            consequential legal matters — with the strategy of a large firm and the attention of a
            close one.
          </p>

          <div class="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              routerLink="/contact"
              class="inline-flex items-center justify-center rounded-sm bg-gold-400 px-8 py-4 text-base font-semibold text-brand-950 shadow-lg transition-colors hover:bg-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950"
            >
              Schedule a Consultation
            </a>
            <a
              routerLink="/practice-areas"
              class="inline-flex items-center justify-center rounded-sm border border-brand-400 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              Explore Practice Areas
            </a>
          </div>

          <!-- Trust strip -->
          <dl class="mt-16 grid max-w-xl grid-cols-3 gap-8 border-t border-brand-700 pt-8">
            <div>
              <dt class="text-3xl font-semibold text-gold-400 sm:text-4xl">40+</dt>
              <dd class="mt-1 text-sm text-brand-200">Years of Experience</dd>
            </div>
            <div>
              <dt class="text-3xl font-semibold text-gold-400 sm:text-4xl">500+</dt>
              <dd class="mt-1 text-sm text-brand-200">Matters Resolved</dd>
            </div>
            <div>
              <dt class="text-3xl font-semibold text-gold-400 sm:text-4xl">6</dt>
              <dd class="mt-1 text-sm text-brand-200">Practice Areas</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Scroll cue -->
      <a
        href="#practice-areas"
        class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-brand-300 transition-colors hover:text-gold-400 lg:block"
        aria-label="Scroll to practice areas"
      >
        <svg class="h-6 w-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  `,
})
export class Hero {
  protected readonly firm = FIRM;
}
