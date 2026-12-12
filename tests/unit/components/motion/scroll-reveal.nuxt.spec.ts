import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import ScrollReveal from '@components/motion/ScrollReveal.vue';
import { type RenderResult, screen } from '@testing-library/vue';
import { useIntersectionObserver, useWindowScroll } from '@vueuse/core';
import { beforeEach, describe, expect, test, vi } from 'vitest';

type IntersectionCallBack = (entries: Array<{ isIntersecting: boolean }>) => void;

let onIntersectLatestCb: IntersectionCallBack | undefined;

vi.mock('@vueuse/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@vueuse/core')>();
  const { ref: vueRef } = await import('vue');
  const y = vueRef(0);

  return {
    ...actual,
    useIntersectionObserver: vi.fn((_target, cb: IntersectionCallBack) => {
      onIntersectLatestCb = cb;

      return {
        stop: vi.fn(),
        pause: vi.fn(),
        resume: vi.fn(),
        isActive: vueRef(true),
      };
    }),
    useWindowScroll: vi.fn(() => ({ y })),
  };
});

const renderScrollReveal = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(ScrollReveal, options);

describe('Scroll Reveal - Unit Test Suite', (): void => {
  const sampleTextContent = 'Sample content';
  let scrollY: Ref<number>;

  beforeEach((): void => {
    vi.clearAllMocks();
    onIntersectLatestCb = undefined;

    const { y } = vi.mocked(useWindowScroll)();
    scrollY = y as Ref<number>;
    scrollY.value = 0;
  });

  test('Renders slotted content with default props', async (): Promise<void> => {
    await renderScrollReveal({
      slots: {
        default: `<p>${sampleTextContent}</p>`,
      },
    });

    expect(screen.getByText(sampleTextContent)).toBeInTheDocument();
    expect(useIntersectionObserver).toHaveBeenCalledOnce();
  });

  test('Handles animatOnlyScrollDown on both down and upward scroll', async (): Promise<void> => {
    await renderScrollReveal({
      props: {
        animateOnlyScrollDown: true,
        animateOnce: true,
        direction: 'down',
        distance: 40,
      },
      slots: {
        default: `<p>${sampleTextContent}</p>`,
      },
    });

    // scroll down then intersect
    scrollY.value = 400;
    onIntersectLatestCb?.([{ isIntersecting: true }]);

    // scroll up
    scrollY.value = 100;
    onIntersectLatestCb?.([{ isIntersecting: true }]);

    expect(screen.getByText(sampleTextContent)).toBeInTheDocument();
  });

  test('Renders cleanly with noAnimation enabled', async (): Promise<void> => {
    await renderScrollReveal({
      props: {
        noAnimation: true,
        duration: 0,
        delay: 0,
      },

      slots: {
        default: `<span>${sampleTextContent}</span>`,
      },
    });

    expect(screen.getByText(sampleTextContent)).toBeInTheDocument();
  });
});
