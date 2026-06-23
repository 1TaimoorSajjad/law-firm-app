import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { Experience } from '../components/experience/experience';
import { Education } from '../components/education/education';
import { Skills } from '../components/skills/skills';
import { CtaBand } from '../components/cta-band/cta-band';
import { FIRM, STATS } from '../data/firm';

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, Experience, Education, Skills, CtaBand],
  template: `
    <app-page-banner
      title="About"
      [subtitle]="'Founding partner of ' + firm.name + ', practicing in ' + firm.location + '.'"
    />

    <!-- Bio -->
    <section class="bg-navy-950 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-start gap-14 lg:grid-cols-12">
          <!-- Portrait + values -->
          <div class="lg:col-span-5">
            <div class="relative mx-auto max-w-sm">
              <div class="absolute -inset-4 rounded-2xl bg-gradient-to-br from-gold-400/25 to-transparent blur-2xl" aria-hidden="true"></div>
              <img
                src="bukhari-portfolio.jpeg"
                [alt]="'Portrait of ' + firm.principal"
                class="relative w-full rounded-2xl border border-gold-400/40 object-cover shadow-2xl"
                width="480"
                height="600"
              />
            </div>
            <div class="mt-6 grid grid-cols-2 gap-3">
              @for (value of values; track value.label) {
                <div class="flex items-center gap-3 rounded-xl border border-gold-400/15 bg-navy-800/50 px-4 py-3 backdrop-blur">
                  <i [class]="value.icon" class="text-gold-400" aria-hidden="true"></i>
                  <span class="text-sm font-medium text-cream">{{ value.label }}</span>
                </div>
              }
            </div>
          </div>

          <!-- Text -->
          <div class="lg:col-span-7">
            <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <i class="fas fa-user"></i> About {{ firm.principal }}
            </span>
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Committed to Excellence in Legal Practice</span>
            </h2>

            <div class="mt-6 space-y-4 text-lg leading-relaxed text-cream/90">
              <p>
                I am <strong class="text-gold-300">{{ firm.principal }}</strong>, a highly dedicated
                legal professional with over <strong class="text-gold-300">9 years</strong> of
                combined experience in the legal field. As the Founding Partner of
                {{ firm.name }}, I have built a reputation for delivering strategic,
                results-driven legal counsel across a broad spectrum of practice areas.
              </p>
              <p>
                My journey in law began at Syed Law Associates in Chiniot (2015), where I developed
                a strong foundation in legal research, court procedures, and client advocacy. Over
                the years, I have represented clients before Civil Courts, Family Courts, District
                Courts, and the High Court — amassing experience in over
                <strong class="text-gold-300">40 cases</strong> across multiple jurisdictions.
              </p>
              <p>
                With an LLM in International and Maritime Law from Bahria University and an LLB
                (Honors) from G.C.U.F, I combine academic depth with practical expertise to navigate
                complex legal landscapes for my clients in {{ firm.jurisdiction }} and beyond.
              </p>
            </div>

            <dl class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              @for (stat of stats; track stat.label) {
                <div class="rounded-xl border border-gold-400/15 bg-navy-800/50 p-4 text-center backdrop-blur">
                  <dt class="font-serif text-2xl font-semibold text-white">{{ stat.value }}</dt>
                  <dd class="mt-1 text-xs text-sand">{{ stat.label }}</dd>
                </div>
              }
            </dl>

            <div class="mt-8 flex flex-col gap-4 sm:flex-row">
              <a [href]="firm.phoneHref" class="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5">
                <i class="fas fa-phone-alt"></i> Book Consultation
              </a>
              <a [href]="'mailto:' + firm.email" class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-7 py-3.5 text-sm font-semibold text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300">
                <i class="fas fa-envelope"></i> Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <app-experience />
    <app-education />
    <app-skills />
    <app-cta-band />
  `,
})
export class AboutPage {
  protected readonly firm = FIRM;
  protected readonly stats = STATS;
  protected readonly values = [
    { icon: 'fas fa-shield-alt', label: 'Integrity' },
    { icon: 'fas fa-handshake', label: 'Client-First' },
    { icon: 'fas fa-bullseye', label: 'Precision' },
    { icon: 'fas fa-lightbulb', label: 'Strategy' },
  ];
}
