import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  CONTACT_CHANNELS,
  FIRM,
  OFFICE_HOURS,
  PRACTICE_AREAS,
} from '../../data/firm';

/**
 * Contact section: a validated reactive form plus contact channels and office
 * hours. A valid submit posts to /api/contact, which emails the firm
 * (see src/server/contact.ts).
 */
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="bg-navy-950 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <i class="fas fa-envelope"></i> Contact
            </span>
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Get In Touch</span>
            </h2>
            <p class="mt-4 text-lg text-sand">
              Ready to discuss your legal matter? Schedule a consultation for advice tailored to your situation.
            </p>
          </div>
        }

        <div class="grid gap-10 lg:grid-cols-5" [class.mt-16]="showHeading()">
          <!-- Contact channels + hours -->
          <div class="space-y-4 lg:col-span-2">
            @for (channel of channels; track channel.label) {
              <a
                [href]="channel.link"
                [target]="channel.link.startsWith('http') ? '_blank' : '_self'"
                rel="noopener"
                class="group flex items-center gap-4 rounded-xl border border-gold-400/15 bg-navy-800/50 p-4 backdrop-blur transition-colors hover:border-gold-400/40"
              >
                <span class="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-gold-400/20 to-gold-500/10 text-gold-400" aria-hidden="true">
                  <i [class]="channel.icon"></i>
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block text-xs uppercase tracking-wide text-sand">{{ channel.label }}</span>
                  <span class="block truncate font-medium text-cream">{{ channel.value }}</span>
                  <span class="block text-xs text-stone">{{ channel.description }}</span>
                </span>
                <i class="fas fa-arrow-right text-gold-500 transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
              </a>
            }

            <div class="rounded-xl border border-gold-400/15 bg-navy-800/50 p-5 backdrop-blur">
              <h3 class="flex items-center gap-2 font-serif text-lg font-semibold text-white">
                <i class="fas fa-clock text-gold-400"></i> Office Hours
              </h3>
              <dl class="mt-4 space-y-2 text-sm">
                @for (slot of hours; track slot.day) {
                  <div class="flex justify-between">
                    <dt class="text-sand">{{ slot.day }}</dt>
                    <dd [class]="slot.closed ? 'text-gold-400' : 'text-cream'">{{ slot.time }}</dd>
                  </div>
                }
              </dl>
            </div>
          </div>

          <!-- Form -->
          <div class="lg:col-span-3">
            <form
              [formGroup]="form"
              (ngSubmit)="submit()"
              novalidate
              class="relative rounded-2xl border border-gold-400/15 bg-navy-800/50 p-6 backdrop-blur sm:p-8"
              aria-labelledby="contact-heading"
            >
              <h3 id="contact-heading" class="font-serif text-xl font-semibold text-white">
                <i class="fas fa-paper-plane mr-2 text-gold-400"></i> Send a Message
              </h3>
              <p class="mt-1 text-sm text-sand">Fill out the form and {{ firm.principal }} will respond within 24 hours.</p>

              @if (submitted()) {
                <div
                  class="mt-6 flex items-start gap-3 rounded-md border border-gold-400/40 bg-gold-400/10 p-4 text-sm text-gold-300"
                  role="status"
                >
                  <i class="fas fa-check-circle mt-0.5 text-gold-400" aria-hidden="true"></i>
                  <span>Thank you — your message has been received. {{ firm.principal }} will be in touch within 24 hours.</span>
                </div>
              }

              @if (error(); as message) {
                <div
                  class="mt-6 flex items-start gap-3 rounded-md border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-300"
                  role="alert"
                >
                  <i class="fas fa-exclamation-circle mt-0.5 text-red-400" aria-hidden="true"></i>
                  <span>
                    {{ message }} You can also email
                    <a [href]="'mailto:' + firm.email" class="underline hover:text-red-200">{{ firm.email }}</a>
                    or call <a [href]="firm.phoneHref" class="underline hover:text-red-200">{{ firm.phone }}</a>.
                  </span>
                </div>
              }

              <!-- Honeypot: hidden from people; bots that fill it are ignored. -->
              <div class="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                <label for="website">Website</label>
                <input id="website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
              </div>

              <div class="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label for="firstName" class="block text-sm font-medium text-cream">First name <span class="text-gold-400">*</span></label>
                  <input id="firstName" type="text" formControlName="firstName" autocomplete="given-name"
                    [class]="fieldClass('firstName')" [attr.aria-invalid]="isInvalid('firstName')" />
                  @if (isInvalid('firstName')) {
                    <p class="mt-1 text-xs text-red-400">Please enter your first name.</p>
                  }
                </div>
                <div>
                  <label for="lastName" class="block text-sm font-medium text-cream">Last name <span class="text-gold-400">*</span></label>
                  <input id="lastName" type="text" formControlName="lastName" autocomplete="family-name"
                    [class]="fieldClass('lastName')" [attr.aria-invalid]="isInvalid('lastName')" />
                  @if (isInvalid('lastName')) {
                    <p class="mt-1 text-xs text-red-400">Please enter your last name.</p>
                  }
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-cream">Email <span class="text-gold-400">*</span></label>
                  <input id="email" type="email" formControlName="email" autocomplete="email"
                    [class]="fieldClass('email')" [attr.aria-invalid]="isInvalid('email')" />
                  @if (isInvalid('email')) {
                    <p class="mt-1 text-xs text-red-400">Enter a valid email address.</p>
                  }
                </div>
                <div>
                  <label for="phone" class="block text-sm font-medium text-cream">Phone</label>
                  <input id="phone" type="tel" formControlName="phone" autocomplete="tel" [class]="fieldClass('phone')" />
                </div>
              </div>

              <div class="mt-5">
                <label for="practiceArea" class="block text-sm font-medium text-cream">Legal area <span class="text-gold-400">*</span></label>
                <select id="practiceArea" formControlName="practiceArea" [class]="fieldClass('practiceArea')" [attr.aria-invalid]="isInvalid('practiceArea')">
                  <option value="" disabled>Select a practice area…</option>
                  @for (area of practiceAreas; track area.id) {
                    <option [value]="area.title">{{ area.title }}</option>
                  }
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Other">Other</option>
                </select>
                @if (isInvalid('practiceArea')) {
                  <p class="mt-1 text-xs text-red-400">Please choose a legal area.</p>
                }
              </div>

              <div class="mt-5">
                <label for="message" class="block text-sm font-medium text-cream">Your message <span class="text-gold-400">*</span></label>
                <textarea id="message" rows="5" formControlName="message" [class]="fieldClass('message')"
                  [attr.aria-invalid]="isInvalid('message')" placeholder="Briefly describe your legal matter…"></textarea>
                @if (isInvalid('message')) {
                  <p class="mt-1 text-xs text-red-400">Please share a few details (at least 10 characters).</p>
                }
              </div>

              <p class="mt-4 text-xs text-stone">
                Submitting this form does not create an attorney–client relationship. Please do not
                include confidential or time-sensitive information.
              </p>

              <button
                type="submit"
                [disabled]="sending()"
                class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-4 text-base font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
              >
                @if (sending()) {
                  <i class="fas fa-spinner fa-spin"></i> Sending…
                } @else {
                  <i class="fas fa-paper-plane"></i> Send Message
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  readonly showHeading = input(true);
  protected readonly firm = FIRM;
  protected readonly practiceAreas = PRACTICE_AREAS;
  protected readonly channels = CONTACT_CHANNELS;
  protected readonly hours = OFFICE_HOURS;
  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    practiceArea: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    website: [''],
  });

  protected isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  protected fieldClass(name: string): string {
    const base =
      'mt-1 block w-full rounded-md border bg-navy-900/70 px-3 py-2.5 text-sm text-cream placeholder:text-stone shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400';
    return this.isInvalid(name)
      ? `${base} border-red-400/60 focus:border-red-400`
      : `${base} border-gold-400/20 focus:border-gold-400`;
  }

  protected async submit(): Promise<void> {
    if (this.sending()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);
    this.submitted.set(false);
    this.error.set(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form.getRawValue()),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        this.error.set(data?.error ?? 'Your message could not be sent. Please try again.');
        return;
      }

      this.submitted.set(true);
      this.form.reset();
    } catch {
      this.error.set('Your message could not be sent. Please check your connection and try again.');
    } finally {
      this.sending.set(false);
    }
  }
}
