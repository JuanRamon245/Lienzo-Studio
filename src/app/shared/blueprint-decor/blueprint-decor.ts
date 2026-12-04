import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

let uid = 0;

/**
 * Decoración de plano técnico (cotas, círculos de referencia, rayados, arcos)
 * sin textos ni números. Se coloca en los márgenes de cada sección.
 */
@Component({
  selector: 'app-blueprint-decor',
  imports: [NgTemplateOutlet],
  templateUrl: './blueprint-decor.html',
  styleUrl: './blueprint-decor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class]': "'v-' + variant()",
  },
})
export class BlueprintDecor {
  /** a: cota vertical a la izquierda · b: composición espejada · c: solo derecha */
  readonly variant = input<'a' | 'b' | 'c'>('a');

  protected readonly clipId = `bp-clip-${++uid}`;
  protected readonly hatch = Array.from({ length: 18 }, (_, i) => i);
  protected readonly ticks = Array.from({ length: 17 }, (_, i) => i);
  protected readonly mirrored = computed(() => this.variant() === 'b');
}
