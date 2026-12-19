import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FIRM, OFFICE_HOURS } from '../../data/firm';

/** Office address, hours and contact details beside an embedded Google Map. */
@Component({
  selector: 'app-office-location',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="office" class="bg-navy-950 py-24 sm:py-28" aria-labelledby="office-heading">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Our office</p>
            <h2 id="office-heading" class="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Find us in {{ firm.jurisdiction }}</span>
            </h2>

            <address class="mt-8 space-y-5 not-italic">
              <div class="flex gap-4">
                <i class="fas fa-map-marker-alt mt-1 w-5 text-gold-400" aria-hidden="true"></i>
                <div>
                  <p class="text-xs uppercase tracking-wide text-sand">Address</p>
                  <p class="text-cream">{{ firm.addressLine }}</p>
                  <a [href]="firm.mapLink" target="_blank" rel="noopener" class="text-sm text-gold-400 hover:text-gold-300">
                    Get directions <i class="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
              <div class="flex gap-4">
                <i class="fas fa-phone-alt mt-1 w-5 text-gold-400" aria-hidden="true"></i>
                <div>
                  <p class="text-xs uppercase tracking-wide text-sand">Phone</p>
                  <a [href]="firm.phoneHref" class="text-cream hover:text-gold-300">{{ firm.phone }}</a>
                </div>
              </div>
              <div class="flex gap-4">
                <i class="fab fa-whatsapp mt-1 w-5 text-gold-400" aria-hidden="true"></i>
                <div>
                  <p class="text-xs uppercase tracking-wide text-sand">WhatsApp</p>
                  <a [href]="firm.whatsappHref" target="_blank" rel="noopener" class="text-cream hover:text-gold-300">
                    Message {{ firm.phone }}
                  </a>
                </div>
              </div>
              <div class="flex gap-4">
                <i class="fas fa-envelope mt-1 w-5 text-gold-400" aria-hidden="true"></i>
                <div>
                  <p class="text-xs uppercase tracking-wide text-sand">Email</p>
                  <a [href]="'mailto:' + firm.email" class="break-all text-cream hover:text-gold-300">{{ firm.email }}</a>
                </div>
              </div>
            </address>

            <div class="mt-8 rounded-xl border border-gold-400/15 bg-navy-800/50 p-5">
              <h3 class="flex items-center gap-2 font-serif text-lg font-semibold text-white">
                <i class="fas fa-clock text-gold-400" aria-hidden="true"></i> Office hours
              </h3>
              <dl class="mt-3 space-y-1.5 text-sm">
                @for (slot of hours; track slot.day) {
                  <div class="flex justify-between gap-4">
                    <dt class="text-sand">{{ slot.day }}</dt>
                    <dd [class]="slot.closed ? 'text-gold-400' : 'text-cream'">{{ slot.time }}</dd>
                  </div>
                }
              </dl>
            </div>
          </div>

          <div class="lg:col-span-7">
            <iframe
              [src]="mapSrc"
              [title]="'Map showing the location of ' + firm.name"
              class="h-80 w-full rounded-2xl border border-gold-400/20 sm:h-96 lg:h-full lg:min-h-[28rem]"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class OfficeLocation {
  protected readonly firm = FIRM;
  protected readonly hours = OFFICE_HOURS;
  /** FIRM.mapEmbed is a constant Google Maps URL built in firm.ts, never user input. */
  protected readonly mapSrc = inject(DomSanitizer).bypassSecurityTrustResourceUrl(FIRM.mapEmbed);
}
