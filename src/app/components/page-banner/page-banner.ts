import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Navy header banner for inner pages. Its top padding also clears the fixed
 * site header, and it shows a simple Home / current-page breadcrumb.
 */
@Component({
  selector: 'app-page-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="relative overflow-hidden bg-brand-900 pb-14 pt-32 text-white">
      <div
        class="absolute inset-0 opacity-20"
        style="background-image: radial-gradient(circle at 15% 20%, rgba(212,175,55,0.25), transparent 40%), radial-gradient(circle at 90% 80%, rgba(159,179,200,0.15), transparent 45%);"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex items-center gap-2 text-sm text-brand-300">
            <li><a routerLink="/" class="transition-colors hover:text-gold-400">Home</a></li>
            <li aria-hidden="true">/</li>
            <li class="text-gold-400" aria-current="page">{{ title() }}</li>
          </ol>
        </nav>
        <h1 class="mt-4 font-serif text-4xl font-semibold sm:text-5xl">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="mt-4 max-w-2xl text-lg text-brand-200">{{ subtitle() }}</p>
        }
      </div>
    </section>
  `,
})
export class PageBanner {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
