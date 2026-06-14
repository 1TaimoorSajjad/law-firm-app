import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DIFFERENTIATORS, FIRM } from '../../data/firm';

/** "Why choose us" — key differentiators on a dark, high-contrast band. */
@Component({
  selector: 'app-why-us',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="why-us" class="bg-brand-900 py-24 text-white sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-16 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Why {{ firm.shortName }}</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              A standard of advocacy you can measure
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-brand-200">
              We pair the resources and rigor of a large practice with the responsiveness of a
              boutique. The result is counsel that is both formidable and genuinely personal.
            </p>
            <a
              routerLink="/team"
              class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
            >
              Meet our attorneys
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <ul class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            @for (item of differentiators; track item.title) {
              <li class="flex gap-5">
                <span
                  class="flex h-12 w-12 flex-none items-center justify-center rounded-md border border-gold-400/40 text-gold-400"
                  aria-hidden="true"
                >
                  <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
                    <path stroke-linecap="round" stroke-linejoin="round" [attr.d]="item.icon" />
                  </svg>
                </span>
                <div>
                  <h3 class="font-serif text-lg font-semibold text-white">{{ item.title }}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-brand-200">{{ item.description }}</p>
                </div>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class WhyUs {
  protected readonly firm = FIRM;
  protected readonly differentiators = DIFFERENTIATORS;
}
