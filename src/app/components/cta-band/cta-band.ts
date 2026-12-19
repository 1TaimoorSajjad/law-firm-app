import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM } from '../../data/firm';

/** Reusable closing call-to-action band linking to the contact page. */
@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      <div
        class="absolute inset-0 opacity-30"
        style="background-image: radial-gradient(circle at 50% 0%, rgba(201,168,76,0.2), transparent 55%);"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <h2 class="font-serif text-3xl font-semibold sm:text-4xl">
          <span class="text-gradient-gold">Ready to discuss your matter?</span>
        </h2>
        <p class="max-w-2xl text-lg text-sand">
          Book a confidential consultation at our {{ firm.jurisdiction }} office. We will listen,
          explain your options and agree the next steps with you.
        </p>
        <div class="flex flex-col gap-4 sm:flex-row">
          <a
            routerLink="/contact"
            class="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-8 py-4 text-base font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            <i class="fas fa-calendar-check" aria-hidden="true"></i> Book a Consultation
          </a>
          <a
            [href]="firm.whatsappHref"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-8 py-4 text-base font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            <i class="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp
          </a>
          <a
            [href]="firm.phoneHref"
            class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-8 py-4 text-base font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            <i class="fas fa-phone-alt"></i> {{ firm.phone }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class CtaBand {
  protected readonly firm = FIRM;
}
