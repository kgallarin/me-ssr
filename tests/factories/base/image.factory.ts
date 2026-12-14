import type { DeepPartial } from '#app/config';
import type { BaseImage } from '@/types/Props.ts';
import { faker } from '@faker-js/faker';
import { defu } from 'defu';

const imageSeeder = (isTemplateType: boolean = false): BaseImage => {
  const fakerImage = faker.image.urlPicsumPhotos();
  if (isTemplateType) {
    return {
      src: '',
      alt: '',
      showLoader: false,
      rounded: '',
      objectFit: '',
      imageClass: '',
      imageContainerClass: '',
      width: 0,
      height: 0,
      aspectRatio: '',
    };
  }

  return {
    src: fakerImage,
    alt: faker.lorem.word(),
    showLoader: faker.datatype.boolean({ probability: 0.5 }),
    rounded: faker.lorem.word(),
    objectFit: faker.lorem.word(),
    imageClass: faker.string.sample(2),
    imageContainerClass: faker.string.sample(4),
    width: faker.number.int({ min: 10, max: 20 }),
    height: faker.number.int({ min: 10, max: 20 }),
    aspectRatio: faker.lorem.word(),
  };
};

export const createImage = (
  overrides?: DeepPartial<BaseImage>,
  isTemplateType: boolean = false,
): BaseImage => defu(overrides, imageSeeder(isTemplateType)) as BaseImage;

export const createImages = (
  quantity: number,
  overrides?: DeepPartial<BaseImage>,
  isTemplateType: boolean = false,
): BaseImage[] => {
  return Array.from({ length: quantity }, (): BaseImage =>
    createImage(overrides, isTemplateType),
  );
};
