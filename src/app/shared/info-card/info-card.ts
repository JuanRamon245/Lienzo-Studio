import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-info-card',
  imports: [Icon],
  templateUrl: './info-card.html',
  styleUrl: './info-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfoCard {
  readonly index = input(1);
  readonly title = input.required<string>();
  readonly icon = input('grid');
  readonly titleUpper = input(false);

  protected readonly label = computed(() => String(this.index()).padStart(2, '0'));
}
