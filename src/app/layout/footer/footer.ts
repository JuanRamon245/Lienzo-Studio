import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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
  protected readonly year = new Date().getFullYear();

  protected readonly socials = [
    { icon: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/' },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/' },
  ];
}
