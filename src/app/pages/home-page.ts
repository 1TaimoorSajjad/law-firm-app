import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../components/hero/hero';
import { PracticeAreas } from '../components/practice-areas/practice-areas';
import { WhyUs } from '../components/why-us/why-us';
import { Testimonials } from '../components/testimonials/testimonials';
import { CtaBand } from '../components/cta-band/cta-band';

/** Landing page: a curated overview that funnels visitors to deeper pages. */
@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, PracticeAreas, WhyUs, Testimonials, CtaBand],
  template: `
    <app-hero />
    <app-practice-areas />
    <app-why-us />
    <app-testimonials />
    <app-cta-band />
  `,
})
export class HomePage {}
