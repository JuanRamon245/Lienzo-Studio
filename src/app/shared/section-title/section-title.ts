import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  templateUrl: './section-title.html',
  styleUrl: './section-title.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitle {
  /** Usa "\n" para forzar salto de línea en móvil. */
  readonly text = input.required<string>();
  readonly headingId = input<string>();
}
