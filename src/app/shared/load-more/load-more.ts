import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-load-more',
  templateUrl: './load-more.html',
  styleUrl: './load-more.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadMore {
  readonly label = input('Cargar más');
  /** Si se indica, se comporta como enlace a un ancla de la página. */
  readonly href = input<string>();
  readonly controls = input<string>();
  readonly pressed = output<void>();
}
