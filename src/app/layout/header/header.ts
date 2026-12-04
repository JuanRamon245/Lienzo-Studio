import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { SiteContent } from '../../core/site-content';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-header',
  imports: [Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'close()',
    '(window:scroll)': 'onScroll()',
  },
})
export class Header {
  protected readonly content = inject(SiteContent);
  private readonly document = inject(DOCUMENT);

  protected readonly open = signal(false);
  protected readonly active = signal('inicio');
  protected readonly scrolled = signal(false);

  constructor() {
    effect(() => {
      this.document.body.classList.toggle('no-scroll', this.open());
    });

    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const sections = Array.from(this.document.querySelectorAll<HTMLElement>('[data-nav]'));
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.active.set(entry.target.getAttribute('data-nav') ?? 'inicio');
            }
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      sections.forEach((s) => observer.observe(s));
      destroyRef.onDestroy(() => observer.disconnect());
      this.onScroll();
    });
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected onScroll(): void {
    const y = this.document.defaultView?.scrollY ?? 0;
    if (y > 8 !== this.scrolled()) {
      this.scrolled.set(y > 8);
    }
  }
}
