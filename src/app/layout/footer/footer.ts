import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Legal } from '../../core/legal';
import { SiteContent } from '../../core/site-content';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly content = inject(SiteContent);
  protected readonly legal = inject(Legal);
  protected readonly year = new Date().getFullYear();

  protected readonly socials = [
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/juan-ram%C3%B3n-de-le%C3%B3n-mart%C3%ADn-918388343/',
    },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/JuanRamon245' },
  ];
}
