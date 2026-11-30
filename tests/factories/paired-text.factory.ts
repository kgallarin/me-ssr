import type { IPairedText } from '@/types/SplitHeroAnimations.ts';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';

type StrictDeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => unknown
    ? T[K]
    : T[K] extends object
      ? StrictDeepPartial<T[K]>
      : T[K];
};
const pairedTextFactorySeeder = (isTemplateType: boolean = false) => {
  if (isTemplateType) {
    return {
      id: '',
      animatePx: {
        left: 0,
        right: 0,
      },

      classes: {
        container: '',
        leftPair: '',
        rightPair: '',
      },

      darken: false,

      hover: {
        left: () => {},
        right: () => {},
        leave: () => {},
      },

      hoveredAny: {
        left: false,
        right: false,
      },

      textContent: {
        left: '',
        right: '',
      },
    };
  }

  return {
    id: faker.lorem.word(1),
    animatePx: {
      left: faker.number.int({ max: 10 }),
      right: faker.number.int({ max: 10 }),
    },

    classes: {
      container: faker.lorem.word(1),
      leftPair: faker.lorem.word(1),
      rightPair: faker.lorem.word(1),
    },

    darken: faker.datatype.boolean({ probability: 0.1 }),

    hover: {
      left: () => {},
      right: () => {},
      leave: () => {},
    },

    hoveredAny: {
      left: faker.datatype.boolean({ probability: 0.1 }),
      right: faker.datatype.boolean({ probability: 0.1 }),
    },

    textContent: {
      left: faker.string.sample(1),
      right: faker.string.sample(1),
    },
  };
};

export const createPairedText = (
  overrides?: StrictDeepPartial<IPairedText>,
  isTemplateType: boolean = false,
): IPairedText => {
  const base = pairedTextFactorySeeder(isTemplateType);
  return defu(overrides as Partial<IPairedText>, base) as IPairedText;
};

export const createPairedTexts = (
  quantity: number,
  overrides?: StrictDeepPartial<IPairedText>,
  isTemplateType: boolean = false,
): IPairedText[] => {
  return Array.from({ length: quantity }, (): IPairedText =>
    createPairedText(overrides, isTemplateType),
  );
};
