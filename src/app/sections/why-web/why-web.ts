import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteContent } from '../../core/site-content';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { InfoCard } from '../../shared/info-card/info-card';
import { Reveal } from '../../shared/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-why-web',
  imports: [SectionTitle, InfoCard, Reveal, BlueprintDecor],
  templateUrl: './why-web.html',
  styleUrl: './why-web.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyWeb {
  protected readonly benefits = inject(SiteContent).benefits;
}
