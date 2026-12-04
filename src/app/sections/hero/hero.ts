import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [BlueprintDecor, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
