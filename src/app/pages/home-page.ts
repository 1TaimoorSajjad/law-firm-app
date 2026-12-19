import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../components/hero/hero';
import { PracticeAreas } from '../components/practice-areas/practice-areas';
import { WhyUs } from '../components/why-us/why-us';
import { ConsultationSteps } from '../components/consultation-steps/consultation-steps';
import { OfficeLocation } from '../components/office-location/office-location';

/**
 * Landing page: what the firm does and where, its practice areas, how it
 * works, how to book a consultation, and where to find the office.
 */
@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, PracticeAreas, WhyUs, ConsultationSteps, OfficeLocation],
  template: `
    <app-hero />
    <app-practice-areas />
    <app-why-us />
    <app-consultation-steps />
    <app-office-location />
  `,
})
export class HomePage {}
