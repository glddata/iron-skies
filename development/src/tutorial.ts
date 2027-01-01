export const TRAINING_STEPS = ['aim', 'cannon', 'missile', 'boost', 'roll', 'route'] as const;
export type TrainingStep = (typeof TRAINING_STEPS)[number];
export type TrainingEvent = 'lock' | 'cannon-kill' | 'missile-kill' | 'armed' | 'reloaded' | 'gate';
const required: Record<TrainingStep, TrainingEvent> = {
  aim: 'lock',
  cannon: 'cannon-kill',
  missile: 'missile-kill',
  boost: 'armed',
  roll: 'reloaded',
  route: 'gate',
};
export function advanceTraining(
  step: TrainingStep,
  event: TrainingEvent,
): TrainingStep | 'complete' {
  if (required[step] !== event) return step;
  return TRAINING_STEPS[TRAINING_STEPS.indexOf(step) + 1] || 'complete';
}
export function trainingCanDamage(step: TrainingStep, mode: string | undefined) {
  return (
    (step === 'cannon' && (mode === 'cannon' || mode === 'boost')) ||
    (step === 'missile' && mode === 'missile')
  );
}
