import { PALETTES } from './palettes';

describe('palettes', () => {
  it('defines the four ergonomic palettes without pure white or pure black', () => {
    expect(PALETTES.map((p) => p.id)).toEqual([
      'amber_paper',
      'papyrus',
      'deep_amber',
      'night_sepia',
    ]);
    for (const p of PALETTES) {
      for (const c of [p.bg, p.surface, p.text]) {
        expect(c.toUpperCase()).not.toBe('#FFFFFF');
        expect(c.toUpperCase()).not.toBe('#000000');
      }
    }
  });
});
