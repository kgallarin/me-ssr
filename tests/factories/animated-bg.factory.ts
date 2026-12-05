import type { DeepPartial } from '#app/config';
import { createTargetAndTransition } from '@/tests/factories/motion/target.transition.factory.ts';
import { createValueAnimationTransition } from '@/tests/factories/motion/value.animation.factory.ts';
import type { AnimatedBg } from '@/types/SplitHeroAnimations.ts';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';

const animatedBgSeeder = (isTemplateType: boolean = false): AnimatedBg => {
  if (isTemplateType) {
    return {
      id: '',
      bg: {
        classes: '',
        imagePath: '',
      },
      animation: {},
      transition: {},
    };
  }

  return {
    id: faker.lorem.word(1),
    bg: {
      classes: faker.lorem.word(1),
      imagePath: faker.lorem.word(1),
    },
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
  };
};

export const createAnimatedBackground = (
  overrides?: DeepPartial<AnimatedBg>,
  isTemplateType: boolean = false,
): AnimatedBg => {
  return defu(overrides, animatedBgSeeder(isTemplateType)) as AnimatedBg;
};

export const createAnimatedBackgrounds = (
  quantity: number,
  overrides?: DeepPartial<AnimatedBg>,
  isTemplateType: boolean = false,
): AnimatedBg[] => {
  return Array.from({ length: quantity }, (): AnimatedBg =>
    createAnimatedBackground(overrides, isTemplateType),
  );
};
