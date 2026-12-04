import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SiteContent } from '../../core/site-content';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { Icon } from '../../shared/icon/icon';
import { LoadMore } from '../../shared/load-more/load-more';
import { Reveal } from '../../shared/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

type Tab = 'servicios' | 'paquetes';

@Component({
  selector: 'app-services',
  imports: [SectionTitle, Icon, LoadMore, Reveal, BlueprintDecor],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  private readonly content = inject(SiteContent);

  protected readonly tab = signal<Tab>('servicios');
  protected readonly items = computed(() =>
    this.tab() === 'servicios' ? this.content.services : this.content.packages,
  );
  /** 8 marcas de altura creciente para la "regla" inferior. */
  protected readonly ticks = [3, 4, 5, 6, 8, 9, 10, 11];

  protected select(tab: Tab): void {
    this.tab.set(tab);
  }

  protected onTabKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next: Tab = this.tab() === 'servicios' ? 'paquetes' : 'servicios';
      this.tab.set(next);
      (document.getElementById(`tab-${next}`) as HTMLElement | null)?.focus();
    }
  }
}
