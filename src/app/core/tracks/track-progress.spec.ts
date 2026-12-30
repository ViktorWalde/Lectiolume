import { LearningTrack, asSectionId, asWorkId } from '../models';
import {
  completionPercent,
  isStepDone,
  stepsByTier,
  toggleStep,
  trackContext,
} from './track-progress';

const TRACKS: readonly LearningTrack[] = [
  {
    id: 'trilha-c',
    title: 'Linguagem C',
    subtitle: 'Trilha de estudo em três níveis',
    level: 'Base → Maestria',
    accent: 'sage',
    steps: [
      {
        linearOrder: 1,
        tier: '1x',
        label: 'Conceitos básicos',
        workId: asWorkId('obra-1'),
        sectionId: asSectionId('sec-1'),
        objective: 'Fundamentos da linguagem.',
      },
      {
        linearOrder: 2,
        tier: '2x',
        label: 'Expressões',
        workId: asWorkId('obra-1'),
        sectionId: asSectionId('sec-2'),
        objective: 'Operadores e conversões.',
      },
      {
        linearOrder: 3,
        tier: '4x',
        label: 'Pré-processador',
        workId: asWorkId('obra-2'),
        sectionId: asSectionId('sec-1'),
        objective: 'Macros e inclusão condicional.',
      },
    ],
  },
];

const track = TRACKS[0];
const [s1, s2] = track.steps;

describe('track progress', () => {
  it('toggles a step and drops the key when unmarking', () => {
    const done = toggleStep({}, track.id, s1.linearOrder);
    expect(isStepDone(done, track.id, s1.linearOrder)).toBe(true);
    expect(toggleStep(done, track.id, s1.linearOrder)).toEqual({});
  });

  it('computes completion over all steps', () => {
    const done = toggleStep({}, track.id, s1.linearOrder);
    expect(completionPercent(track, done)).toBe(Math.round(100 / track.steps.length));
    expect(completionPercent({ ...track, steps: [] }, done)).toBe(0);
  });

  it('groups steps by tier', () => {
    const tiers = (['1x', '2x', '4x'] as const).flatMap((t) => stepsByTier(track, t));
    expect(tiers).toHaveLength(track.steps.length);
  });
});

describe('trackContext', () => {
  it('prefers the exact section and exposes the next step', () => {
    const ctx = trackContext(TRACKS, track.id, s1.workId, s1.sectionId);
    expect(ctx?.step).toBe(s1);
    expect(ctx?.nextStep).toBe(s2);
  });

  it('is null without an active track or when the work is not part of it', () => {
    expect(trackContext(TRACKS, null, s1.workId, s1.sectionId)).toBeNull();
    expect(trackContext(TRACKS, track.id, asWorkId('unknown'), asSectionId('x'))).toBeNull();
  });
});
