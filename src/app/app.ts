import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Methodology } from './sections/methodology/methodology';
import { Services } from './sections/services/services';
import { Testimonials } from './sections/testimonials/testimonials';
import { WhyWeb } from './sections/why-web/why-web';
import { Works } from './sections/works/works';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, WhyWeb, Services, Methodology, Works, Testimonials, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
