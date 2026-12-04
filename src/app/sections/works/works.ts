import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SiteContent, Work } from '../../core/site-content';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { LoadMore } from '../../shared/load-more/load-more';
import { Reveal } from '../../shared/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';
import { WorkModal } from '../../shared/work-modal/work-modal';

const STEP = 6;

@Component({
  selector: 'app-works',
  imports: [SectionTitle, LoadMore, WorkModal, Reveal, BlueprintDecor],
  templateUrl: './works.html',
  styleUrl: './works.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Works {
  private readonly all = inject(SiteContent).works;

  private readonly visibleCount = signal(STEP);
  protected readonly visible = computed(() => this.all.slice(0, this.visibleCount()));
  protected readonly hasMore = computed(() => this.visibleCount() < this.all.length);
  protected readonly selected = signal<Work | null>(null);

  protected loadMore(): void {
    this.visibleCount.update((n) => Math.min(n + STEP, this.all.length));
  }

  protected open(work: Work): void {
    this.selected.set(work);
  }

  protected close(): void {
    this.selected.set(null);
  }
}
