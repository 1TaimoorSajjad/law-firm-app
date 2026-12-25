import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONSULTATION_STEPS, FIRM } from '../../data/firm';

/** "How to book a consultation": three steps and the ways to start. */
@Component({
  selector: 'app-consultation-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section id="consultation" class="bg-navy-900 py-24 sm:py-28" aria-labelledby="consultation-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Consultations</p>
          <h2 id="consultation-heading" class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            <span class="text-gradient-gold">How to book a consultation</span>
          </h2>
          <p class="mt-4 text-lg text-sand">
            Consultations are held at our {{ firm.jurisdiction }} office during office hours.
          </p>
          <p class="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-navy-800/60 px-5 py-2 text-sm text-cream">
            <i class="fas fa-receipt text-gold-400" aria-hidden="true"></i>
            Consultation fee: <span class="font-semibold text-gold-300">{{ firm.consultationFeeLabel }}</span>
          </p>
        </div>

        <ol class="mt-14 grid gap-6 md:grid-cols-3">
          @for (step of steps; track step.title; let i = $index) {
            <li class="rounded-2xl border border-gold-400/15 bg-navy-800/50 p-7 backdrop-blur">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 font-serif text-lg font-semibold text-gold-400"
                aria-hidden="true"
                >{{ i + 1 }}</span
              >
              <h3 class="mt-5 font-serif text-xl font-semibold text-white">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-sand">{{ step.description }}</p>
            </li>
          }
        </ol>

        <div class="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            routerLink="/contact"
            class="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5"
          >
            <i class="fas fa-paper-plane" aria-hidden="true"></i> Send an enquiry
          </a>
          <a
            [href]="firm.whatsappHref"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-7 py-3.5 text-sm font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            <i class="fab fa-whatsapp" aria-hidden="true"></i> Message on WhatsApp
          </a>
          <a
            [href]="firm.phoneHref"
            class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-7 py-3.5 text-sm font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            <i class="fas fa-phone-alt" aria-hidden="true"></i> Call {{ firm.phone }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class ConsultationSteps {
  protected readonly firm = FIRM;
  protected readonly steps = CONSULTATION_STEPS;
}
