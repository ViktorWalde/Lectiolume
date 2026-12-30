import { SectionId, WorkId } from './ids.model';
import { HighlightTone } from './reading.model';

/** Trilhas guiadas. Espelha `learning_tracks` / `track_steps` no banco. */

export type TrackMode = 'linear' | 'exponential';
export type TrackTier = '1x' | '2x' | '4x';

export interface TrackStep {
  readonly workId: WorkId;
  readonly sectionId: SectionId;
  readonly linearOrder: number;
  readonly tier: TrackTier;
  readonly label: string;
  readonly objective: string;
}

export interface LearningTrack {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly level: string;
  readonly accent: HighlightTone;
  readonly steps: readonly TrackStep[];
}
