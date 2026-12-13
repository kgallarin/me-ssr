import { baseContainerPage } from '@/tests/unit/support/components/base/base-container.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import BaseContainer from '@components/base/BaseContainer.vue';
import type { RenderResult } from '@testing-library/vue';
import { beforeEach, describe, expect, test } from 'vitest';

const renderBaseContainer = (options = {}) =>
  renderAndInitializeStore(BaseContainer, options);

describe('Base Container - Unit Test Suite', (): void => {
  const sampleTextContent = 'Default Slot Content';
  let rerender: RenderResult['rerender'] | undefined;

  beforeEach(async (): Promise<void> => {
    const renderer = await renderBaseContainer({
      slots: {
        default: sampleTextContent,
      },
    });

    ({ rerender } = renderer);
  });

  test('Mounts properly', (): void => {
    expect(baseContainerPage.mainContainer).toBeInTheDocument();
  });

  test('Has correct text content on slot', (): void => {
    expect(baseContainerPage.mainContainer).toHaveTextContent(sampleTextContent);
  });

  test('Has correct classes when passing "sandwich prop"', async (): Promise<void> => {
    await rerender?.({
      sandwich: true,
    });

    expect(baseContainerPage.mainContainer).toHaveClass(
      'shadow-bottom bg-gray-lighter',
    );
  });
});
