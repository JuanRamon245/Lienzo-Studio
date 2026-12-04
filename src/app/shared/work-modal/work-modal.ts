import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Work } from '../../core/site-content';

@Component({
  selector: 'app-work-modal',
  templateUrl: './work-modal.html',
  styleUrl: './work-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class WorkModal implements OnDestroy {
  readonly work = input.required<Work>();
  readonly closed = output<void>();

  protected readonly index = signal(0);
  protected readonly closing = signal(false);

  private readonly document = inject(DOCUMENT);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly previousFocus = this.document.activeElement as HTMLElement | null;
  private touchX: number | null = null;

  constructor() {
    this.document.body.classList.add('no-scroll');
    afterNextRender(() => this.panel()?.nativeElement.focus());
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('no-scroll');
    this.previousFocus?.focus?.();
  }

  protected go(step: number): void {
    const total = this.work().slides.length;
    this.index.update((i) => (i + step + total) % total);
  }

  protected goTo(i: number): void {
    this.index.set(i);
  }

  protected close(): void {
    if (this.closing()) return;
    this.closing.set(true);
    setTimeout(() => this.closed.emit(), 220);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'Escape') this.close();
    else if (event.key === 'ArrowRight') this.go(1);
    else if (event.key === 'ArrowLeft') this.go(-1);
    else if (event.key === 'Tab') this.trapFocus(event);
  }

  protected onTouchStart(event: TouchEvent): void {
    this.touchX = event.touches[0]?.clientX ?? null;
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (this.touchX === null) return;
    const dx = (event.changedTouches[0]?.clientX ?? this.touchX) - this.touchX;
    if (Math.abs(dx) > 40) this.go(dx < 0 ? 1 : -1);
    this.touchX = null;
  }

  private trapFocus(event: KeyboardEvent): void {
    const root = this.panel()?.nativeElement;
    if (!root) return;
    const focusable = Array.from(
      root.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
    );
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
