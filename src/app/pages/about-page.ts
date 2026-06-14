import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { WhyUs } from '../components/why-us/why-us';
import { Testimonials } from '../components/testimonials/testimonials';
import { CtaBand } from '../components/cta-band/cta-band';
import { FIRM } from '../data/firm';

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, WhyUs, Testimonials, CtaBand],
  template: `
    <app-page-banner
      title="About"
      [subtitle]="'Trusted counsel for ' + firm.jurisdiction + ' since 1998.'"
    />

    <!-- Firm story -->
    <section class="bg-white py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Our Story</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              A firm built on judgment, not just precedent
            </h2>
            <div class="mt-6 space-y-4 text-lg leading-relaxed text-brand-600">
              <p>
                {{ firm.name }} was founded on a simple conviction: that clients deserve senior
                attention at every stage of their matter. What began as a two-partner practice has
                grown into a respected {{ firm.jurisdiction }} firm — without losing the
                hands-on approach that defined it.
              </p>
              <p>
                We represent founders, established companies, and families through their most
                consequential decisions. Our attorneys are courtroom-tested and boardroom-trusted,
                and we measure our success by the outcomes we secure and the relationships we keep.
              </p>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand-100 ring-1 ring-brand-100">
            @for (stat of stats; track stat.label) {
              <div class="bg-white p-8 text-center">
                <dt class="font-serif text-4xl font-semibold text-brand-900">{{ stat.value }}</dt>
                <dd class="mt-2 text-sm text-brand-600">{{ stat.label }}</dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>

    <app-why-us />
    <app-testimonials />
    <app-cta-band />
  `,
})
export class AboutPage {
  protected readonly firm = FIRM;
  protected readonly stats = [
    { value: '40+', label: 'Years of combined experience' },
    { value: '500+', label: 'Matters resolved' },
    { value: '6', label: 'Core practice areas' },
    { value: '98%', label: 'Client retention' },
  ];
}
