import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM, PRINCIPLES } from '../../data/firm';

/** How the firm works with clients. */
@Component({
  selector: 'app-why-us',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="how-we-work" class="bg-navy-950 py-24 sm:py-28" aria-labelledby="how-we-work-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-16 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">How we work</p>
            <h2 id="how-we-work-heading" class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">What you can expect from us</span>
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-sand">
              Whether you come to us with a dispute, a family matter or a business question, these
              are the standards we hold ourselves to.
            </p>
            <a
              routerLink="/about"
              class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
            >
              About the firm
              <i class="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </a>
          </div>

          <ul class="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            @for (item of principles; track item.title) {
              <li class="rounded-2xl border border-gold-400/15 bg-navy-800/40 p-7 backdrop-blur">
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
  protected readonly firm = FIRM;
  protected readonly principles = PRINCIPLES;
}
