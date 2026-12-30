/** Preferências ergonômicas. Espelha `user_visual_preferences` no banco. */

export type PaletteId = 'amber_paper' | 'papyrus' | 'deep_amber' | 'night_sepia';
export type ReadingMode = 'documentation' | 'book_spread';
export type FontFamilyId = 'serif_ergonomic' | 'sans_clean' | 'mono_tech';

export interface VisualPreferences {
  readonly palette: PaletteId;
  readonly readingMode: ReadingMode;
  readonly fontFamily: FontFamilyId;
  readonly fontSizePx: number;
  readonly lineHeight: number;
  readonly measureCh: number;
  readonly atmosphereEnabled: boolean;
  readonly focusRulerEnabled: boolean;
  readonly reducedMotion: boolean;
  readonly gridInspectorEnabled: boolean;
  readonly breakTimerMin: number;
}

export interface PaletteMeta {
  readonly id: PaletteId;
  readonly name: string;
  readonly desc: string;
  readonly bg: string;
  readonly surface: string;
  readonly text: string;
  readonly accent: string;
}

/** Faixa fechada [min, max] com passo do controle deslizante. */
export interface NumericRange {
  readonly min: number;
  readonly max: number;
  readonly step: number;
}
