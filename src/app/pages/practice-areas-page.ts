import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { PracticeAreas } from '../components/practice-areas/practice-areas';
import { CtaBand } from '../components/cta-band/cta-band';

@Component({
  selector: 'app-practice-areas-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, PracticeAreas, CtaBand],
  template: `
    <app-page-banner
      title="Practice Areas"
      subtitle="Advice and court representation in Civil, Corporate & Commercial, Criminal, and Family Law."
    />
    <app-practice-areas [showHeading]="false" />
    <app-cta-band />
  `,
})
export class PracticeAreasPage {}
