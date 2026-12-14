import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Legal } from '../../core/legal';
import { SiteContent } from '../../core/site-content';
import { BlueprintDecor } from '../../shared/blueprint-decor/blueprint-decor';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

type Status = 'idle' | 'sending' | 'sent';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, SectionTitle, Icon, Reveal, BlueprintDecor],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly info = inject(SiteContent).contact;
  protected readonly legal = inject(Legal);
  private readonly fb = inject(FormBuilder);

  protected readonly projectTypes = [
    'Web corporativa',
    'Tienda online',
    'Landing page',
    'Rediseño',
    'Mantenimiento',
    'Otro',
  ];

  protected readonly budgets = [
    'Menos de 500 €',
    'Entre 500 y 1.000 €',
    'Entre 1.000 y 2.000 €',
    'Más de 2.000 €',
    'Aún no lo sé',
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[+\d\s()-]{9,}$/)]],
    type: ['Web corporativa', Validators.required],
    budget: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
    privacy: [false, Validators.requiredTrue],
  });

  protected readonly status = signal<Status>('idle');
  protected readonly sentName = signal('');

  protected invalid(control: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstInvalid = document.querySelector<HTMLElement>('.ct-form .ng-invalid:not(form)');
      firstInvalid?.focus();
      return;
    }
    const v = this.form.getRawValue();
    this.sentName.set(v.name.trim().split(' ')[0]);

    // Sin servidor: se abre la app de correo del visitante con el mensaje ya escrito.
    // La web no envía ni guarda nada; es el visitante quien lo envía desde su correo.
    const subject = `Solicitud de presupuesto · ${v.type} · ${v.name.trim()}`;
    const lines = [
      `Hola, soy ${v.name.trim()}${v.company ? ' (' + v.company.trim() + ')' : ''}.`,
      '',
      v.message.trim(),
      '',
      `Tipo de proyecto: ${v.type}`,
      v.budget ? `Presupuesto aproximado: ${v.budget}` : null,
      v.phone ? `Teléfono: ${v.phone.trim()}` : null,
      `Correo: ${v.email.trim()}`,
    ].filter((line) => line !== null);
    const body = lines.join('\r\n');

    window.location.href =
      `mailto:${this.info.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.status.set('sent');
  }

  /** Vuelve al formulario conservando lo escrito, por si el correo no se abrió. */
  protected back(): void {
    this.status.set('idle');
  }
}
