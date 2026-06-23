import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { FIRM, STATS } from '../../data/firm';

/** Full-height hero with portrait, rotating title, and key statistics. */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section
      id="home"
      class="relative flex min-h-screen items-center overflow-hidden bg-navy-950"
    >
      <!-- Layered backdrop -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
        aria-hidden="true"
      ></div>
      <div
        class="absolute inset-0 opacity-30"
        style="background-image: radial-gradient(circle at 18% 28%, rgba(201,168,76,0.28), transparent 42%), radial-gradient(circle at 82% 72%, rgba(28,48,82,0.6), transparent 48%);"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- Text -->
          <div class="animate-fade-in-up lg:col-span-7">
            <p class="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <span class="h-2 w-2 rounded-full bg-gold-400"></span>
              {{ firm.principalTitle }}
            </p>

            <h1 class="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {{ firm.principal }}
            </h1>

            <p class="mt-4 flex min-h-[2rem] items-center text-xl font-medium text-gold-300 sm:text-2xl">
              <span>{{ displayText() }}</span>
              <span class="ml-0.5 inline-block w-0.5 animate-pulse bg-gold-400 text-transparent">|</span>
            </p>

            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-cream/90">
              Highly dedicated legal professional with LLB (Honors) and LLM, bringing
              <strong class="text-gold-300">9+ years</strong> of combined legal experience.
              Specializing in Corporate &amp; Commercial Law with a proven track record across
              Islamabad's District, High, and Civil Courts.
            </p>

            <div class="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                routerLink="/contact"
                class="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-br from-gold-400 to-gold-500 px-8 py-4 text-base font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                <i class="fas fa-phone-alt"></i>
                Schedule Consultation
              </a>
              <a
                routerLink="/about"
                class="inline-flex items-center justify-center gap-2 rounded-md border border-gold-400/40 px-8 py-4 text-base font-semibold text-gold-400 backdrop-blur transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <i class="fas fa-user"></i>
                Learn More
              </a>
            </div>
          </div>

          <!-- Portrait -->
          <div class="flex justify-center lg:col-span-5">
            <div class="relative">
              <div class="absolute -inset-4 rounded-full bg-gradient-to-br from-gold-400/30 to-transparent blur-2xl" aria-hidden="true"></div>
              <img
                src="bukhari-portfolio.jpeg"
                [alt]="'Portrait of ' + firm.principal"
                class="animate-float relative h-80 w-80 rounded-full border-2 border-gold-400/50 object-cover object-top shadow-2xl sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem]"
                width="448"
                height="448"
              />
            </div>
          </div>
        </div>

        <!-- Stats -->
        <dl class="mt-16 grid grid-cols-2 gap-4 border-t border-gold-400/15 pt-10 sm:grid-cols-4 sm:gap-8">
          @for (stat of stats; track stat.label) {
            <div class="text-center sm:text-left">
              <div class="mb-2 text-gold-400"><i [class]="stat.icon" class="text-2xl"></i></div>
              <dt class="font-serif text-3xl font-semibold text-white sm:text-4xl">{{ stat.value }}</dt>
              <dd class="mt-1 text-sm text-sand">{{ stat.label }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
})
export class Hero implements OnInit, OnDestroy {
  protected readonly firm = FIRM;
  protected readonly stats = STATS;
  protected readonly displayText = signal('');

  private readonly titles = [
    'Corporate Lawyer',
    'Commercial Law Expert',
    'Legal Strategist',
    'Your Trusted Advocate',
  ];
  private titleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    // Typewriter only runs in the browser; guarded by the timer being a no-op
    // during server prerender (setTimeout exists but the component is destroyed).
    if (typeof window !== 'undefined') {
      this.type();
    }
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  private type(): void {
    const title = this.titles[this.titleIndex];
    this.charIndex += this.deleting ? -1 : 1;
    this.displayText.set(title.substring(0, this.charIndex));

    let speed = this.deleting ? 60 : 100;
    if (!this.deleting && this.charIndex === title.length) {
      speed = 2000;
      this.deleting = true;
    } else if (this.deleting && this.charIndex === 0) {
      this.deleting = false;
      this.titleIndex = (this.titleIndex + 1) % this.titles.length;
      speed = 400;
    }
    this.timer = setTimeout(() => this.type(), speed);
  }
}
