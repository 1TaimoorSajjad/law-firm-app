import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { Contact } from '../components/contact/contact';

@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, Contact],
  template: `
    <app-page-banner
      title="Contact"
      subtitle="Ready to discuss your legal matter? Schedule a consultation — response within 24 hours."
    />
    <app-contact [showHeading]="false" />
  `,
})
export class ContactPage {}
