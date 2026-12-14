import { Injectable, signal } from '@angular/core';

export type LegalDoc = 'aviso' | 'privacidad' | 'cookies';

/** Controla qué texto legal está abierto (pie de página, formulario…). */
@Injectable({
  providedIn: 'root',
})
export class Legal {
  readonly doc = signal<LegalDoc | null>(null);

  open(doc: LegalDoc): void {
    this.doc.set(doc);
  }

  close(): void {
    this.doc.set(null);
  }
}
