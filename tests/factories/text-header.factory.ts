import type { DeepPartial } from '#app/config';
import { createTargetAndTransition } from '@/tests/factories/motion/target.transition.factory.ts';
import { createValueAnimationTransition } from '@/tests/factories/motion/value.animation.factory.ts';
import type { ITextHeader } from '@/types/SplitHeroAnimations.ts';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';

const textHeaderSeeder = (isTemplateType: boolean = false): ITextHeader => {
  if (isTemplateType) {
    return {
      theme: 'light',
      label: '',
      direction: 'none',
      initial: {},
      animation: {},
      transition: {},
      headerClasses: '',
      subTextClasses: '',
    };
  }

  return {
    theme: 'light',
    label: faker.lorem.word(1),
    direction: 'none',
    initial: createTargetAndTransition({
      x: 24,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    }),
    animation: createTargetAndTransition({
      x: 28,
      opacity: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    }),
    transition: createValueAnimationTransition({
      duration: 0.8,
      ease: 'easeOut',
    }),
    headerClasses: faker.lorem.word(),
    subTextClasses: faker.lorem.word(),
  };
};

export const createTextHeader = (
  overrides?: DeepPartial<ITextHeader>,
  isTemplateType: boolean = false,
): ITextHeader => {
  return defu(overrides, textHeaderSeeder(isTemplateType)) as ITextHeader;
};

export const createTextHeaders = (
  quantity: number,
  overrides?: DeepPartial<ITextHeader>,
  isTemplateType: boolean = false,
): ITextHeader[] => {
  return Array.from({ length: quantity }, (): ITextHeader =>
    createTextHeader(overrides, isTemplateType),
  );
};
