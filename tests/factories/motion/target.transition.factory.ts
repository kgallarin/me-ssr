import type { DeepPartial } from '#app/config';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';
import type { TargetAndTransition } from 'motion-v';

export const createTargetAndTransition = (
  overrides: DeepPartial<TargetAndTransition> = {},
): TargetAndTransition => {
  const defaults: TargetAndTransition = {
    x: faker.number.int({ min: -40, max: 40 }),
    y: faker.number.int({ min: -20, max: 20 }),
    opacity: faker.number.float({ min: 0.2, max: 1, fractionDigits: 2 }),
    scale: faker.number.float({ min: 0.9, max: 1.1, fractionDigits: 2 }),
    transition: {
      duration: faker.number.float({ min: 0.2, max: 1.2, fractionDigits: 1 }),
      ease: 'easeOut',
    },
  };

  return defu(overrides as TargetAndTransition, defaults) as TargetAndTransition;
};
