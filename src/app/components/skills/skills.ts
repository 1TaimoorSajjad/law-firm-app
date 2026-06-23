import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  input,
  signal,
} from '@angular/core';
import { SKILLS } from '../../data/firm';

/** Areas of expertise shown as animated proficiency bars. */
@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="bg-navy-900 py-24 sm:py-28">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        @if (showHeading()) {
          <div class="mx-auto max-w-2xl text-center">
            <span class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <i class="fas fa-chart-line"></i> Expertise
            </span>
            <h2 class="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
              <span class="text-gradient-gold">Areas of Proficiency</span>
            </h2>
          </div>
        }

        <ul class="grid gap-x-12 gap-y-7 sm:grid-cols-2" [class.mt-16]="showHeading()">
          @for (skill of skills; track skill.name) {
            <li>
              <div class="flex items-center justify-between">
                <span class="flex items-center gap-2.5 text-sm font-medium text-cream">
                  <i [class]="skill.icon" class="text-gold-400" aria-hidden="true"></i>
                  {{ skill.name }}
                </span>
                <span class="text-sm font-semibold text-gold-400">{{ skill.percentage }}%</span>
              </div>
              <div
                class="mt-2 h-2 overflow-hidden rounded-full bg-navy-700"
                role="progressbar"
                [attr.aria-valuenow]="skill.percentage"
                aria-valuemin="0"
                aria-valuemax="100"
                [attr.aria-label]="skill.name + ' proficiency'"
              >
                <div
                  class="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-[width] duration-1000 ease-out"
                  [style.width.%]="animate() ? skill.percentage : 0"
                ></div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Skills implements OnInit {
  readonly showHeading = input(true);
  protected readonly skills = SKILLS;
  protected readonly animate = signal(false);

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      // Defer so the transition runs from 0 → target on first paint.
      setTimeout(() => this.animate.set(true), 200);
    } else {
      // Show full bars in prerendered HTML (no animation on the server).
      this.animate.set(true);
    }
  }
}
