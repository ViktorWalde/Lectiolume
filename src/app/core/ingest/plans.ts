import { CPPREFERENCE_C } from './cppreference-c';
import { CPPREFERENCE_CPP } from './cppreference-cpp';
import type { CppreferencePlan } from './cppreference-plan';

/** As obras que `npm run ingest -- <nome>` sabe gerar, pelo nome. */
export const INGEST_PLANS: Readonly<Record<string, CppreferencePlan>> = {
  'cppreference-c': CPPREFERENCE_C,
  'cppreference-cpp': CPPREFERENCE_CPP,
};
