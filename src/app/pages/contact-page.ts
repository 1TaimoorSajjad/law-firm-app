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
      subtitle="Book a consultation by phone, WhatsApp or the form below. We reply within one working day."
    />
    <app-contact [showHeading]="false" />
  `,
})
export class ContactPage {}
