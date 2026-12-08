import { createAnimatedBackgrounds } from '@/tests/factories/animated-bg.factory.ts';
import { stackedBgUnitPage } from '@/tests/unit/support/components/motion/landing-hero/stacked-bg.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import type { StackedAnimatedBg } from '@/types/SplitHeroAnimations.ts';
import StackedBg from '@components/motion/landing-hero/StackedBg.vue';
import type { RenderResult } from '@testing-library/vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderStackedBg = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(StackedBg, options);

describe('Stacked Background - Unit Test Suite', (): void => {
  let stackedBg: StackedAnimatedBg;

  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    stackedBg = {
      stack: createAnimatedBackgrounds(2),
    };

    await renderStackedBg({
      props: {
        stackedBg,
      },
    });
  });

  test('Renders parent properly', (): void => {
    expect(stackedBgUnitPage.getStackedBgCointainerByIndex(0)).toBeInTheDocument();
  });

  test('Renders correct count with the given props', (): void => {
    expect(stackedBgUnitPage.stackedBgContainer.length).toEqual(2);
  });

  test('Passing multiple stacked backgrounds exists in the document', (): void => {
    expect(stackedBgUnitPage.stackedBgContainer.length).toEqual(
      stackedBg.stack.length,
    );
  });
});
