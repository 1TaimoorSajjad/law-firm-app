import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBanner } from '../components/page-banner/page-banner';
import { OfficeLocation } from '../components/office-location/office-location';
import { CtaBand } from '../components/cta-band/cta-band';
import { ACHIEVEMENTS, FIRM, PRACTICE_AREAS, PRINCIPAL_PROFILE, PRINCIPLES } from '../data/firm';

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PageBanner, OfficeLocation, CtaBand],
  template: `
    <app-page-banner
      title="About the Firm"
      [subtitle]="firm.name + ' is a law firm in ' + firm.jurisdiction + ' advising individuals, families and businesses.'"
    />

    <!-- The firm -->
    <section class="bg-navy-950 py-24 sm:py-28" aria-labelledby="firm-heading">
      <div class="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div class="lg:col-span-7">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">The firm</p>
          <h2 id="firm-heading" class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            <span class="text-gradient-gold">A {{ firm.jurisdiction }} practice for individuals, families and businesses</span>
          </h2>
          <div class="mt-6 space-y-4 text-lg leading-relaxed text-cream/90">
            <p>
              {{ firm.name }} was founded in {{ firm.founded }} by {{ firm.principal }}, Advocate High
              Court. The firm advises clients and represents them before the Civil, Family and District
              Courts and the High Court.
            </p>
            <p>
              Its work covers {{ practiceList }}: from property and contract disputes to bail, custody
              and inheritance matters, and from contract drafting to regulatory compliance for
              businesses.
            </p>
            <p>
              Clients deal directly with their advocate, receive clear advice on their options and
              costs, and can expect their matter to be handled in confidence.
            </p>
          </div>
          <a
            routerLink="/practice-areas"
            class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
          >
            See our practice areas <i class="fas fa-arrow-right text-xs" aria-hidden="true"></i>
          </a>
        </div>

        <ul class="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          @for (item of principles; track item.title) {
            <li class="flex gap-4 rounded-xl border border-gold-400/15 bg-navy-800/50 p-5 backdrop-blur">
              <i [class]="item.icon" class="mt-1 w-5 text-gold-400" aria-hidden="true"></i>
              <div>
                <h3 class="font-serif text-lg font-semibold text-white">{{ item.title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-sand">{{ item.description }}</p>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>

    <!-- Founding partner -->
    <section class="bg-navy-900 py-24 sm:py-28" aria-labelledby="partner-heading">
      <div class="mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div class="lg:col-span-4">
          <img
            src="bukhari-portfolio.jpeg"
            [alt]="'Portrait of ' + firm.principal"
            class="mx-auto w-full max-w-xs rounded-2xl border border-gold-400/30 object-cover shadow-2xl lg:max-w-none"
            width="480"
            height="600"
            loading="lazy"
          />
        </div>

        <div class="lg:col-span-8">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Founding partner</p>
          <h2 id="partner-heading" class="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            {{ firm.principalFullName }}
          </h2>
          <p class="mt-1 text-gold-300">{{ firm.principalTitle }}</p>
          <p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sand">
            <span class="inline-flex items-center gap-2">
              <i class="fas fa-landmark text-gold-400" aria-hidden="true"></i>
              Islamabad High Court enrolment no. {{ firm.ihcEnrolmentNo }}
            </span>
            <a
              [href]="firm.ihcLookupUrl"
              target="_blank"
              rel="noopener"
              class="font-semibold text-gold-400 transition-colors hover:text-gold-300"
            >
              Look it up on the court's site <i class="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
            </a>
          </p>

          <p class="mt-6 text-lg leading-relaxed text-cream/90">
            {{ firm.principal }} began legal practice in 2015 at Syed Law Associates in Chiniot, and
            practised as an associate in Islamabad before founding {{ firm.name }} in
            {{ firm.founded }}. {{ firm.principal }} holds an LLM in International and Maritime Law
            from Bahria University.
          </p>

          <div class="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 class="flex items-center gap-2 font-serif text-lg font-semibold text-white">
                <i class="fas fa-graduation-cap text-gold-400" aria-hidden="true"></i> Qualifications
              </h3>
              <ul class="mt-4 space-y-2.5">
                @for (item of profile.qualifications; track item) {
                  <li class="flex gap-3 text-sm text-sand">
                    <i class="fas fa-angle-right mt-1 flex-none text-gold-400" aria-hidden="true"></i>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>
            <div>
              <h3 class="flex items-center gap-2 font-serif text-lg font-semibold text-white">
                <i class="fas fa-briefcase text-gold-400" aria-hidden="true"></i> Professional background
              </h3>
              <ul class="mt-4 space-y-2.5">
                @for (item of profile.background; track item) {
                  <li class="flex gap-3 text-sm text-sand">
                    <i class="fas fa-angle-right mt-1 flex-none text-gold-400" aria-hidden="true"></i>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <a
            [href]="firm.linkedin"
            target="_blank"
            rel="noopener"
            class="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
          >
            <i class="fab fa-linkedin" aria-hidden="true"></i> {{ firm.principal }} on LinkedIn
          </a>
        </div>
      </div>
    </section>

    <!-- Achievements: anonymised Islamabad High Court matters -->
    <section id="achievements" class="bg-navy-950 py-24 sm:py-28" aria-labelledby="achievements-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Achievements</p>
          <h2 id="achievements-heading" class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            <span class="text-gradient-gold">Recent matters before the Islamabad High Court</span>
          </h2>
          <p class="mt-4 text-lg text-sand">
            Matters in which {{ firm.principal }} appeared, with the outcome the court recorded.
            Client details are kept confidential.
          </p>
        </div>

        <ul class="mt-12 grid gap-5 md:grid-cols-2">
          @for (item of achievements; track $index) {
            <li class="flex flex-col rounded-2xl border border-gold-400/15 bg-navy-800/50 p-6 backdrop-blur">
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{{ item.area }}</p>
              <p class="mt-3 leading-relaxed text-cream/90">{{ item.matter }}</p>
              <p class="mt-4 flex gap-2 border-t border-gold-400/10 pt-4 text-sm text-sand">
                <i [class]="outcomeIcon[item.tone]" class="mt-0.5 flex-none text-gold-400" aria-hidden="true"></i>
                <span><span class="font-semibold text-white">Outcome:</span> {{ item.outcome }}</span>
              </p>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-office-location />
    <app-cta-band />
  `,
})
export class AboutPage {
  protected readonly firm = FIRM;
  protected readonly principles = PRINCIPLES;
  protected readonly profile = PRINCIPAL_PROFILE;
  protected readonly achievements = ACHIEVEMENTS;
  protected readonly outcomeIcon: Record<string, string> = {
    favourable: 'fas fa-circle-check',
    mixed: 'fas fa-circle-half-stroke',
    unfavourable: 'fas fa-circle-xmark',
    unknown: 'fas fa-circle-question',
  };
  protected readonly practiceList = PRACTICE_AREAS.map((area) => area.title.toLowerCase())
    .join(', ')
    .replace(/, ([^,]*)$/, ' and $1');
}
