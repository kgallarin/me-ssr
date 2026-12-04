import { createAnimatedBackground } from '@/tests/factories/animated-bg.factory.ts';
import { animatedBackgroundImagePage } from '@/tests/unit/support/components/motion/landing-hero/animated-background-image.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import AnimatedBackgroundImage from '@components/motion/landing-hero/AnimatedBackgroundImage.vue';
import type { RenderResult } from '@testing-library/vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderAnimatedBackgroundImage = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(AnimatedBackgroundImage, options);
describe('Animated Background Image - Unit Test Suite', (): void => {
  let config: ReturnType<typeof createAnimatedBackground>;
  // let debug: RenderResult['debug'] | undefined;
  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    config = createAnimatedBackground();

    await renderAnimatedBackgroundImage({
      props: {
        config,
      },
    });

    // ({ debug } = renderer);
  });

  test('Main component mounts properly', async (): Promise<void> => {
    expect(animatedBackgroundImagePage.mainContainer).toBeInTheDocument();
  });

  test('Image has correct classes', async (): Promise<void> => {
    expect(animatedBackgroundImagePage.mainContainer).toHaveClass(config.bg.classes);
  });

  test('Image has correct backgroundImage style value', async (): Promise<void> => {
    expect(animatedBackgroundImagePage.mainContainer).toHaveStyle({
      backgroundImage: config.bg.imagePath,
    });
  });
});
