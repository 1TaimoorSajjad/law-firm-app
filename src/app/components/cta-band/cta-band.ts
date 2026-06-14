import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Reusable closing call-to-action band linking to the contact page. */
@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="bg-brand-950 py-16 sm:py-20">
      <div class="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <h2 class="font-serif text-3xl font-semibold text-white sm:text-4xl">
          Ready to discuss your matter?
        </h2>
        <p class="max-w-2xl text-lg text-brand-200">
          Schedule a confidential consultation with our team. We’ll listen, assess your options, and
          outline a clear path forward.
        </p>
        <a
          routerLink="/contact"
          class="inline-flex items-center justify-center rounded-sm bg-gold-400 px-8 py-4 text-base font-semibold text-brand-950 shadow-lg transition-colors hover:bg-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950"
        >
          Schedule a Consultation
        </a>
      </div>
    </section>
  `,
})
export class CtaBand {}
