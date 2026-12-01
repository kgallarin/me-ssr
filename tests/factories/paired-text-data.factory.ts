import type { DeepPartial } from '#app/config';
import type { PairedTextData } from '@/types/SplitHeroAnimations.ts';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';

const textHeaderSeeder = (isTemplateType: boolean = false): PairedTextData => {
  if (isTemplateType) {
    return {
      id: '',
      darken: false,
      leftTextContent: '',
      rightTextContent: '',
      containerClass: '',
      leftPairClass: '',
      rightPairClass: '',
      animatePxLeft: {
        desktop: faker.number.int({ min: 320, max: 1440 }),
        tablet: faker.number.int({ min: 320, max: 1440 }),
        mobile: faker.number.int({ min: 320, max: 1440 }),
      },
      animatePxRight: {
        desktop: faker.number.int({ min: 320, max: 1440 }),
        tablet: faker.number.int({ min: 320, max: 1440 }),
        mobile: faker.number.int({ min: 320, max: 1440 }),
      },
    };
  }

  return {
    id: faker.lorem.word(1),
    darken: false,
    leftTextContent: faker.string.sample(2),
    rightTextContent: faker.string.sample(2),
    containerClass: faker.lorem.word(1),
    leftPairClass: faker.lorem.word(1),
    rightPairClass: faker.lorem.word(1),
    animatePxLeft: {
      desktop: faker.number.int({ min: 320, max: 1440 }),
      tablet: faker.number.int({ min: 320, max: 1440 }),
      mobile: faker.number.int({ min: 320, max: 1440 }),
    },
    animatePxRight: {
      desktop: faker.number.int({ min: 320, max: 1440 }),
      tablet: faker.number.int({ min: 320, max: 1440 }),
      mobile: faker.number.int({ min: 320, max: 1440 }),
    },
  };
};

export const createTextHeader = (
  overrides?: DeepPartial<PairedTextData>,
  isTemplateType: boolean = false,
): PairedTextData => {
  return defu(overrides, textHeaderSeeder(isTemplateType)) as PairedTextData;
};

export const createTextHeaders = (
  quantity: number,
  overrides?: DeepPartial<PairedTextData>,
  isTemplateType: boolean = false,
): PairedTextData[] => {
  return Array.from({ length: quantity }, (): PairedTextData =>
    createTextHeader(overrides, isTemplateType),
  );
};
