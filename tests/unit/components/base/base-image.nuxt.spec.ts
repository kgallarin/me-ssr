import { createImage } from '@/tests/factories/base/image.factory.ts';
import { baseImagePage } from '@/tests/unit/support/components/base/base-image.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import BaseImage from '@components/base/BaseImage.vue';
import { fireEvent } from '@testing-library/vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderBaseImage = (options = {}) =>
  renderAndInitializeStore(BaseImage, options);

describe('Base Image - Unit Test Suite', (): void => {
  let baseImage: ReturnType<typeof createImage>;

  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    baseImage = createImage();

    await renderBaseImage({
      props: {
        ...baseImage,
      },
    });
  });

  test('Skeleton loader shows when image is not loaded', async (): Promise<void> => {
    const imgElmSpy = vi
      .spyOn(HTMLImageElement.prototype, 'complete', 'get')
      .mockReturnValue(false);

    await renderBaseImage({
      props: {
        ...baseImage,
        showLoader: true,
      },
    });

    expect(baseImagePage.querySkeletonAnimation).toBeInTheDocument();
    expect(baseImagePage.imageMain).toHaveClass('opacity-0');

    imgElmSpy.mockRestore();
  });

  test('Skeleton loader not showing after the load event fires', async (): Promise<void> => {
    await fireEvent.load(baseImagePage.imageMain);
    expect(baseImagePage.querySkeletonAnimation).not.toBeInTheDocument();
  });

  test('Skeleton loader not showing either when "imgRef.value is true"', async (): Promise<void> => {
    const imgElmSpy = vi
      .spyOn(HTMLImageElement.prototype, 'complete', 'get')
      .mockReturnValue(true);

    await renderBaseImage({
      props: {
        ...baseImage,
        showLoader: false,
      },
    });

    expect(baseImagePage.querySkeletonAnimation).not.toBeInTheDocument();

    imgElmSpy.mockRestore();
  });

  test('Image tag correctly has classes from the prop', (): void => {
    expect(baseImagePage.imageMain).toHaveClass(baseImage.imageClass!);
  });

  test('Container has correct classes from the prop', (): void => {
    expect(baseImagePage.mainContainer).toHaveClass(baseImage.imageContainerClass!);
  });

  test('Both container and image tag has props.rounded class', (): void => {
    expect(baseImagePage.mainContainer).toHaveClass(baseImage.rounded!);
    expect(baseImagePage.imageMain).toHaveClass(baseImage.rounded!);
  });
});
