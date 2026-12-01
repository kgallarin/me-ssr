import type { DeepPartial } from '#app/config';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';
import type { ValueAnimationTransition } from 'motion-v';
import { vi } from 'vitest';

export const createValueAnimationTransition = (
  overrides: DeepPartial<ValueAnimationTransition> = {},
): ValueAnimationTransition => {
  const defaults: ValueAnimationTransition = {
    type: 'tween',
    duration: faker.number.float({ min: 0.2, max: 1.2, fractionDigits: 1 }),
    delay: 0,
    ease: 'easeOut',
    repeat: 0,
    repeatType: 'loop',
    repeatDelay: 0,
    onComplete: vi.fn(),
    onUpdate: vi.fn(),
  };

  return defu(
    overrides as unknown as ValueAnimationTransition,
    defaults,
  ) as ValueAnimationTransition;
};
