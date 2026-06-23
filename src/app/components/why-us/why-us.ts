import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DIFFERENTIATORS, FIRM } from '../../data/firm';

/** Core values / differentiators on a deep navy band. */
@Component({
  selector: 'app-why-us',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="why-us" class="bg-navy-950 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-16 lg:grid-cols-12">
          <div class="lg:col-span-4">
            @if (showHeading()) {
              <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
                <i class="fas fa-gem"></i> Why {{ firm.shortName }}
              </span>
            }
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Principles that guide every case</span>
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-sand">
              Strategic, results-driven counsel delivered with candor and care. These are the
              commitments behind every matter we take on.
            </p>
            <a
              routerLink="/about"
              class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
            >
              More about {{ firm.principal }}
              <i class="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </a>
          </div>

          <ul class="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            @for (item of differentiators; track item.title) {
              <li class="rounded-2xl border border-gold-400/15 bg-navy-800/40 p-7 backdrop-blur transition-colors hover:border-gold-400/40">
                <span
                  class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-500/10 text-gold-400"
                  aria-hidden="true"
                >
                  <i [class]="item.icon" class="text-xl"></i>
                </span>
                <h3 class="mt-5 font-serif text-xl font-semibold text-white">{{ item.title }}</h3>
                <p class="mt-2 text-sm leading-relaxed text-sand">{{ item.description }}</p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class WhyUs {
  readonly showHeading = input(true);
  protected readonly firm = FIRM;
  protected readonly differentiators = DIFFERENTIATORS;
}
