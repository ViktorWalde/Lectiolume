import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { buildWork, provideContent, settle } from '../../testing/content-fixtures';
import { CreditsView } from './credits-view';

describe('CreditsView', () => {
  it('mostra séries publicadas, licenças adotadas e o catálogo de fontes avaliadas', async () => {
    const cWork = {
      ...buildWork({ id: 'linguagem-c-basicos' }),
      title: 'Conceitos básicos de C',
      author: 'Colaboradores do cppreference.com',
      versionLabel: 'cppreference, arquivo de 2025-02-09',
      licenseCode: 'CC-BY-SA-3.0',
      sourceUrl: 'https://en.cppreference.com/w/c/language',
      attribution: 'Aviso completo da referência da linguagem C.',
      series: { id: 'linguagem-c', title: 'Linguagem C', volume: 1, volumes: 8 },
    };
    await TestBed.configureTestingModule({
      imports: [CreditsView],
      providers: [provideRouter([]), provideContent([cWork])],
    }).compileComponents();

    const fixture = TestBed.createComponent(CreditsView);
    await settle();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('Créditos e licenças');
    expect(el.textContent).toContain('Linguagem C');
    expect(el.textContent).toContain('Aviso completo da referência da linguagem C.');
    expect(el.textContent).toContain('Creative Commons Atribuição-CompartilhaIgual 3.0');
    expect(el.textContent).toContain('cppreference.com');
    expect(el.textContent).toContain('C++ Core Guidelines');
    expect(el.querySelector('a[href="3rdpartylicenses.txt"]')).not.toBeNull();
  });
});
