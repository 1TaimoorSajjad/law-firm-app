import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FIRM, PRACTICE_AREAS } from '../../data/firm';

/**
 * Contact section: a validated reactive form plus office details. No backend —
 * a valid submit simply surfaces a confirmation and resets the form. Swap the
 * `submit()` body for a real HTTP call when wiring up a server.
 */
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="bg-brand-50 py-24 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">Get in Touch</p>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Schedule a Consultation
            </h2>
            <p class="mt-4 text-lg text-brand-600">
              Tell us about your matter and we’ll respond within one business day.
            </p>
          </div>
        }

        <div class="grid gap-10 lg:grid-cols-5" [class.mt-16]="showHeading()">
          <!-- Form -->
          <div class="lg:col-span-3">
            <form
              [formGroup]="form"
              (ngSubmit)="submit()"
              novalidate
              class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-8"
              aria-labelledby="contact-heading"
            >
              <h3 id="contact-heading" class="sr-only">Consultation request form</h3>

              @if (submitted()) {
                <div
                  class="mb-6 flex items-start gap-3 rounded-md bg-green-50 p-4 text-sm text-green-800 ring-1 ring-green-200"
                  role="status"
                >
                  <svg class="mt-0.5 h-5 w-5 flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Thank you — your request has been received. A member of our team will be in touch shortly.</span>
                </div>
              }

              <div class="grid gap-6 sm:grid-cols-2">
                <div>
                  <label for="name" class="block text-sm font-medium text-brand-800">
                    Full name <span class="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    formControlName="name"
                    autocomplete="name"
                    [class]="fieldClass('name')"
                    [attr.aria-invalid]="isInvalid('name')"
                    [attr.aria-describedby]="isInvalid('name') ? 'name-error' : null"
                  />
                  @if (isInvalid('name')) {
                    <p id="name-error" class="mt-1 text-xs text-red-600">Please enter your name.</p>
                  }
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-brand-800">
                    Email <span class="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    [class]="fieldClass('email')"
                    [attr.aria-invalid]="isInvalid('email')"
                    [attr.aria-describedby]="isInvalid('email') ? 'email-error' : null"
                  />
                  @if (isInvalid('email')) {
                    <p id="email-error" class="mt-1 text-xs text-red-600">Enter a valid email address.</p>
                  }
                </div>

                <div>
                  <label for="phone" class="block text-sm font-medium text-brand-800">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    formControlName="phone"
                    autocomplete="tel"
                    [class]="fieldClass('phone')"
                  />
                </div>

                <div>
                  <label for="practiceArea" class="block text-sm font-medium text-brand-800">
                    Practice area <span class="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="practiceArea"
                    formControlName="practiceArea"
                    [class]="fieldClass('practiceArea')"
                    [attr.aria-invalid]="isInvalid('practiceArea')"
                  >
                    <option value="" disabled>Select an area…</option>
                    @for (area of practiceAreas; track area.id) {
                      <option [value]="area.id">{{ area.title }}</option>
                    }
                    <option value="other">Other / Not sure</option>
                  </select>
                  @if (isInvalid('practiceArea')) {
                    <p class="mt-1 text-xs text-red-600">Please choose a practice area.</p>
                  }
                </div>
              </div>

              <div class="mt-6">
                <label for="message" class="block text-sm font-medium text-brand-800">
                  How can we help? <span class="text-red-600" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  rows="5"
                  formControlName="message"
                  [class]="fieldClass('message')"
                  [attr.aria-invalid]="isInvalid('message')"
                  [attr.aria-describedby]="isInvalid('message') ? 'message-error' : null"
                ></textarea>
                @if (isInvalid('message')) {
                  <p id="message-error" class="mt-1 text-xs text-red-600">
                    Please share a few details (at least 10 characters).
                  </p>
                }
              </div>

              <p class="mt-4 text-xs text-brand-500">
                Submitting this form does not create an attorney–client relationship. Please do not
                include confidential or time-sensitive information.
              </p>

              <button
                type="submit"
                class="mt-6 w-full rounded-sm bg-brand-900 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 sm:w-auto"
              >
                Request Consultation
              </button>
            </form>
          </div>

          <!-- Office info -->
          <aside class="lg:col-span-2">
            <div class="h-full rounded-2xl bg-brand-900 p-8 text-white">
              <h3 class="font-serif text-xl font-semibold">Our Office</h3>
              <dl class="mt-6 space-y-6 text-sm">
                <div class="flex gap-4">
                  <svg class="h-6 w-6 flex-none text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <div>
                    <dt class="font-semibold text-brand-100">Address</dt>
                    <dd class="mt-1 text-brand-300">
                      {{ firm.address.line1 }}, {{ firm.address.line2 }}<br />
                      {{ firm.address.city }}, {{ firm.address.state }} {{ firm.address.zip }}
                    </dd>
                  </div>
                </div>
                <div class="flex gap-4">
                  <svg class="h-6 w-6 flex-none text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 0 1 2-2h2.5l2 5-2 1.5a11 11 0 0 0 5 5l1.5-2 5 2V20a2 2 0 0 1-2 2A16 16 0 0 1 3 5z" />
                  </svg>
                  <div>
                    <dt class="font-semibold text-brand-100">Phone</dt>
                    <dd class="mt-1">
                      <a [href]="'tel:' + firm.phone" class="text-brand-300 transition-colors hover:text-gold-400">{{ firm.phone }}</a>
                    </dd>
                  </div>
                </div>
                <div class="flex gap-4">
                  <svg class="h-6 w-6 flex-none text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 7l9 6 9-6M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
                  </svg>
                  <div>
                    <dt class="font-semibold text-brand-100">Email</dt>
                    <dd class="mt-1">
                      <a [href]="'mailto:' + firm.email" class="text-brand-300 transition-colors hover:text-gold-400">{{ firm.email }}</a>
                    </dd>
                  </div>
                </div>
                <div class="flex gap-4">
                  <svg class="h-6 w-6 flex-none text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 2" />
                  </svg>
                  <div>
                    <dt class="font-semibold text-brand-100">Hours</dt>
                    <dd class="mt-1 text-brand-300">{{ firm.hours }}</dd>
                  </div>
                </div>
              </dl>

              <!-- Map placeholder -->
              <div class="mt-8 overflow-hidden rounded-lg ring-1 ring-brand-700">
                <iframe
                  title="Map to our office"
                  class="h-48 w-full border-0 grayscale"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-74.014%2C40.706%2C-74.006%2C40.713&layer=mapnik&marker=40.7095%2C-74.0107"
                ></iframe>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  /** Show the centered section heading (suppressed when a page banner titles the page). */
  readonly showHeading = input(true);
  protected readonly firm = FIRM;
  protected readonly practiceAreas = PRACTICE_AREAS;
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    practiceArea: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** True once a control is invalid AND the user has interacted with it. */
  protected isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  protected fieldClass(name: string): string {
    const base =
      'mt-1 block w-full rounded-md border bg-white px-3 py-2.5 text-sm text-brand-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400';
    return this.isInvalid(name)
      ? `${base} border-red-400 focus:border-red-400`
      : `${base} border-brand-200 focus:border-gold-400`;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // No backend wired up — log the payload and confirm to the user.
    console.log('Consultation request:', this.form.getRawValue());
    this.submitted.set(true);
    this.form.reset({ name: '', email: '', phone: '', practiceArea: '', message: '' });
  }
}
