import { buildWork } from '../../testing/content-fixtures';
import { summarizeWork } from './static-source';
import { catalogCredits, publishedCredits, publishedLicenses } from './credits';

const cppWork = (id: string, volume: number) =>
  summarizeWork({
    ...buildWork({ id }),
    title: `Volume ${volume}`,
    author: 'Colaboradores do cppreference.com',
    versionLabel: 'cppreference, arquivo de 2025-02-09',
    licenseCode: 'CC-BY-SA-3.0',
    sourceUrl: 'https://en.cppreference.com/w/c/language',
    attribution: 'Aviso completo CC BY-SA 3.0.',
    series: { id: 'linguagem-c', title: 'Linguagem C', volume, volumes: 2 },
    editions: [
      { language: 'pt-BR', kind: 'translation', file: `${id}.pt-BR.json` },
      { language: 'en', kind: 'original', file: `${id}.en.json` },
    ],
  });

describe('créditos e licenças do acervo', () => {
  it('agrupa volumes da mesma série e mantém obras avulsas separadas', () => {
    const standalone = summarizeWork({
      ...buildWork({ id: 'avulsa' }),
      title: 'Obra Avulsa',
      licenseCode: 'CC-BY-4.0',
      sourceUrl: 'https://example.com/avulsa',
      attribution: 'Crédito da avulsa.',
    });
    const list = publishedCredits([cppWork('c-1', 1), cppWork('c-2', 2), standalone]);
    expect(list).toHaveLength(2);
    expect(list[0]).toMatchObject({
      id: 'linguagem-c',
      title: 'Linguagem C',
      volumeCount: 2,
      firstWorkId: 'c-1',
      licenseLabel: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      translated: true,
    });
    expect(list[1]).toMatchObject({
      id: 'avulsa',
      title: 'Obra Avulsa',
      volumeCount: 1,
      licenseLabel: 'CC BY 4.0',
      translated: false,
    });
  });

  it('lista sem duplicar as licenças adotadas pelas obras publicadas', () => {
    const licenses = publishedLicenses([cppWork('c-1', 1), cppWork('c-2', 2)]);
    expect(licenses.map((l) => l.spdx)).toEqual(['CC-BY-SA-3.0']);
  });

  it('marca no catálogo quais fontes já estão publicadas no acervo', () => {
    const sources = catalogCredits([cppWork('c-1', 1)]);
    const cppref = sources.find((s) => s.source.id === 'cppreference');
    const kotlin = sources.find((s) => s.source.id === 'kotlin-docs');
    const guidelines = sources.find((s) => s.source.id === 'cpp-core-guidelines');

    expect(cppref?.inCatalog).toBe(true);
    expect(cppref?.use).toBe('translate');
    expect(cppref?.translationLicenseLabel).toBe('CC BY-SA 3.0');
    expect(kotlin?.inCatalog).toBe(false);
    expect(kotlin?.use).toBe('translate');
    expect(guidelines?.inCatalog).toBe(false);
    expect(guidelines?.use).toBe('reference');
    expect(guidelines?.translationLicenseLabel).toBeNull();
    expect(guidelines?.note).toBe('Só uso pessoal ou interno: só citar e linkar.');
  });
});
