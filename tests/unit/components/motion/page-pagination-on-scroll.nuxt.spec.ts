import { pagePaginationOnScrollPage } from '@/tests/unit/support/components/motion/page-pagination-on-scroll.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import PagePaginationOnScrollButtons from '@components/motion/PagePaginationOnScrollButtons.vue';
import type { RenderResult } from '@testing-library/vue';
import { useScroll } from '@vueuse/core';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useRoute } from 'vue-router';

/**
 * Default pagination navigation when scrolling past a threshold.
 * See usePaginationNavOnScroll composable
 *
 * @example
 * const { scrollThreshold = 500 } = options;
 */

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-router')>();

  return {
    ...actual,
    useRoute: vi.fn(),
  };
});

vi.mock('@vueuse/core', () => ({
  useScroll: vi.fn(),
}));
const renderPaginationOnScrollButtons = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(PagePaginationOnScrollButtons, options);

describe('Page Pagination On Scroll - Unit Test Suite', (): void => {
  const scrollY = ref(0);
  const routeState = ref<{ name: string | undefined }>({ name: 'about' });

  beforeEach((): void => {
    vi.clearAllMocks();

    Object.defineProperty(window, 'innerHeight', {
      value: 800,
      configurable: true,
      writable: true,
    });

    scrollY.value = 0;
    routeState.value = { name: 'about' };

    vi.mocked(useRoute).mockReturnValue(
      routeState.value as ReturnType<typeof useRoute>,
    );

    vi.mocked(useScroll).mockReturnValue({
      y: scrollY,
    } as unknown as ReturnType<typeof useScroll>);
  });

  test('Navigations does not render when not ready or scroll is below threshold', async (): Promise<void> => {
    scrollY.value = 500;

    const { rerender } = await renderPaginationOnScrollButtons({
      props: {
        isReady: true,
      },
    });

    expect(
      pagePaginationOnScrollPage.scalesWhenPressContainerLeft,
    ).not.toBeInTheDocument();

    scrollY.value = 600;
    await rerender({ isReady: false });

    expect(
      pagePaginationOnScrollPage.scalesWhenPressContainerRight,
    ).not.toBeInTheDocument();
  });

  test('Renders both prev and next links on middle routes when ready, scrolled past given scrollY value and boundary not visible', async (): Promise<void> => {
    routeState.value = { name: 'about' };

    // verticalScrollPosition.value + window.innerHeight >= elementTop;
    scrollY.value = 600; // 600 + 800 = 1400 >= 1400 -> visible -> hidden

    await renderPaginationOnScrollButtons({
      props: {
        isReady: true,
      },
    });

    expect(pagePaginationOnScrollPage.scalesOnpress).length(2);

    expect(pagePaginationOnScrollPage.allLinks).length(2);

    expect(pagePaginationOnScrollPage.btnAtIndex(0)).toHaveAttribute('href', '/');

    expect(pagePaginationOnScrollPage.btnAtIndex(1)).toHaveAttribute('href', '/me');
  });

  test('Hides navigations when boundaryRf enters the viewport', async (): Promise<void> => {
    const boundaryEl = document.createElement('footer');

    Object.defineProperty(boundaryEl, 'offsetTop', {
      value: 1400,
      configurable: true,
    });

    routeState.value = { name: 'about' };

    scrollY.value = 600;

    await renderPaginationOnScrollButtons({
      props: {
        isReady: true,
        boundaryRef: boundaryEl,
      },
    });

    expect(
      pagePaginationOnScrollPage.scalesWhenPressContainerLeft,
    ).not.toBeInTheDocument();
  });
});
