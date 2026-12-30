/** Estado efêmero de interface (não persistido no banco). */

export type AppView = 'home' | 'tracks' | 'reader' | 'credits';
export type ShelfLayout = 'shelf' | 'grid';
export type FormatFilter = 'all' | 'documentation' | 'book';
export type SearchScope = 'works' | 'in_text';
export type PanelAnchor = 'left' | 'center' | 'right';

export type BubbleTab =
  'search' | 'toc' | 'ergonomics' | 'notebook' | 'timer' | 'shortcuts' | 'code' | 'pause' | null;
