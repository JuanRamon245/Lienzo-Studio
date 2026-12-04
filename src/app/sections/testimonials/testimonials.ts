import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SiteContent } from '../../core/site-content';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { InfoCard } from '../../shared/info-card/info-card';
import { LoadMore } from '../../shared/load-more/load-more';
import { Reveal } from '../../shared/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

const STEP = 2;

@Component({
  selector: 'app-testimonials',
  imports: [SectionTitle, InfoCard, LoadMore, Reveal, BlueprintDecor],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Testimonials {
  private readonly all = inject(SiteContent).testimonials;
  private readonly count = signal(STEP);

  protected readonly visible = computed(() => this.all.slice(0, this.count()));
  protected readonly hasMore = computed(() => this.count() < this.all.length);

  protected loadMore(): void {
    this.count.update((n) => Math.min(n + STEP, this.all.length));
  }
}
