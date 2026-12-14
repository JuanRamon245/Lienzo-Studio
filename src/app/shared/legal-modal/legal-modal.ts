import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Legal, LegalDoc } from '../../core/legal';
import { SiteContent } from '../../core/site-content';

@Component({
  selector: 'app-legal-modal',
  templateUrl: './legal-modal.html',
  styleUrl: './legal-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class LegalModal implements OnDestroy {
  protected readonly legal = inject(Legal);
  protected readonly contact = inject(SiteContent).contact;
  protected readonly closing = signal(false);
  protected readonly updated = 'diciembre de 2026';

  protected readonly tabs: { id: LegalDoc; label: string }[] = [
    { id: 'aviso', label: 'Aviso legal' },
    { id: 'privacidad', label: 'Privacidad' },
    { id: 'cookies', label: 'Cookies' },
  ];

  private readonly document = inject(DOCUMENT);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly previousFocus = this.document.activeElement as HTMLElement | null;

  constructor() {
    this.document.body.classList.add('no-scroll');
    afterNextRender(() => this.panel()?.nativeElement.focus());
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('no-scroll');
    this.previousFocus?.focus?.();
  }

  protected show(doc: LegalDoc): void {
    this.legal.open(doc);
    this.panel()?.nativeElement.scrollTo({ top: 0 });
  }

  protected close(): void {
    if (this.closing()) return;
    this.closing.set(true);
    setTimeout(() => this.legal.close(), 220);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'Escape') this.close();
    else if (event.key === 'Tab') this.trapFocus(event);
  }

  private trapFocus(event: KeyboardEvent): void {
    const root = this.panel()?.nativeElement;
    if (!root) return;
    const focusable = Array.from(root.querySelectorAll<HTMLElement>('button, a[href]'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && this.document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this.document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
