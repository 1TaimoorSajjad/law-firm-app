import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { Team } from '../components/team/team';
import { CtaBand } from '../components/cta-band/cta-band';

@Component({
  selector: 'app-team-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, Team, CtaBand],
  template: `
    <app-page-banner
      title="Our Team"
      subtitle="Seasoned advocates, each dedicated to a focused area of the law."
    />
    <app-team [showHeading]="false" />
    <app-cta-band />
  `,
})
export class TeamPage {}
