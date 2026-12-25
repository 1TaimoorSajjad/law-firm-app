import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageBanner } from '../components/page-banner/page-banner';
import { Contact } from '../components/contact/contact';
import { FIRM } from '../data/firm';

@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageBanner, Contact],
  template: `
    <app-page-banner
      title="Contact"
      [subtitle]="subtitle"
    />
    <app-contact [showHeading]="false" />
  `,
})
export class ContactPage {
  protected readonly subtitle =
    `Book a consultation by phone, WhatsApp or the form below. We reply within one working day. ` +
    `The consultation fee is ${FIRM.consultationFeeLabel}.`;
}
