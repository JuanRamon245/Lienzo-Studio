import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Legal } from './core/legal';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Methodology } from './sections/methodology/methodology';
import { Services } from './sections/services/services';
import { Testimonials } from './sections/testimonials/testimonials';
import { WhyWeb } from './sections/why-web/why-web';
import { Works } from './sections/works/works';
import { DemoNotice } from './shared/demo-notice/demo-notice';
import { LegalModal } from './shared/legal-modal/legal-modal';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, WhyWeb, Services, Methodology, Works, Testimonials, Contact, Footer, LegalModal, DemoNotice],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly legal = inject(Legal);
}
