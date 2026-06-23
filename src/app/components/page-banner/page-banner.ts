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
    <section class="relative overflow-hidden bg-navy-900 pb-14 pt-32">
      <div
        class="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
        aria-hidden="true"
      ></div>
      <div
        class="absolute inset-0 opacity-30"
        style="background-image: radial-gradient(circle at 15% 20%, rgba(201,168,76,0.25), transparent 42%), radial-gradient(circle at 90% 80%, rgba(28,48,82,0.6), transparent 48%);"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex items-center gap-2 text-sm text-sand">
            <li><a routerLink="/" class="transition-colors hover:text-gold-400">Home</a></li>
            <li class="text-stone" aria-hidden="true">/</li>
            <li class="text-gold-400" aria-current="page">{{ title() }}</li>
          </ol>
        </nav>
        <h1 class="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
          <span class="text-gradient-gold">{{ title() }}</span>
        </h1>
        @if (subtitle()) {
          <p class="mt-4 max-w-2xl text-lg text-sand">{{ subtitle() }}</p>
        }
      </div>
    </section>
  `,
})
export class PageBanner {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
