import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SiteContent } from '../../core/site-content';
import { Icon } from '../icon/icon';

/**
 * Aviso de que la web es una demostración de portfolio.
 * No guarda nada en el navegador (ni cookies ni almacenamiento): vuelve a salir en cada visita.
 */
@Component({
  selector: 'app-demo-notice',
  imports: [Icon],
  templateUrl: './demo-notice.html',
  styleUrl: './demo-notice.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoNotice {
  protected readonly contact = inject(SiteContent).contact;
  protected readonly visible = signal(true);
  protected readonly leaving = signal(false);

  protected dismiss(): void {
    this.leaving.set(true);
    setTimeout(() => this.visible.set(false), 300);
  }
}
