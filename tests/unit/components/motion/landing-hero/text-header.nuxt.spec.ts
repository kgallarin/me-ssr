import { createTextHeader } from '@/tests/factories/text-header.factory.ts';
import { textHeadersUnitPage } from '@/tests/unit/support/components/motion/landing-hero/text-headers.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import type { AppTheme } from '@/types/App.ts';
import type { HoverDirections } from '@/types/SplitHeroAnimations.ts';
import TextHeaders from '@components/motion/landing-hero/TextHeaders.vue';
import { type RenderResult, cleanup } from '@testing-library/vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderTextHeaders = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(TextHeaders, options);
describe('Text Header - Unit Test Suite', (): void => {
  let pairedTextHeaders: ReturnType<typeof createTextHeader>;
  let receivedSlotProps: { direction: HoverDirections; theme: AppTheme };
  // let debug: RenderResult['debug'];
  // let rerender: RenderResult['rerender'];

  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    pairedTextHeaders = createTextHeader();

    await renderTextHeaders({
      slots: {
        'sub-text': (slotProps: {
          direction: HoverDirections;
          theme: AppTheme;
        }): string => {
          receivedSlotProps = slotProps;
          // return `direction: ${slotProps.direction}, Theme: ${slotProps.theme}`;
          return 'Some Title';
        },
      },
      props: {
        pairedTextHeaders,
      },
    });

    // ({ debug } = renderer);
  });

  describe('Slots', () => {
    test('Slot has correct value and given slot props', (): void => {
      expect(textHeadersUnitPage.subText).toHaveTextContent('Some Title');

      expect(receivedSlotProps.direction).toEqual(pairedTextHeaders.direction);
      expect(receivedSlotProps.theme).toEqual(pairedTextHeaders.theme);
    });

    test('Updated slot has correct value', async (): Promise<void> => {
      cleanup();

      await renderTextHeaders({
        slots: {
          'sub-text': '<h1>Updated Title</h1>',
        },
        props: {
          pairedTextHeaders,
        },
      });

      expect(textHeadersUnitPage.subText).toHaveTextContent('Updated Title');
    });
  });

  test('Text left has correct value and class names', (): void => {
    expect(textHeadersUnitPage.textHeaderLeft).toHaveTextContent(
      pairedTextHeaders.label,
    );

    expect(textHeadersUnitPage.textHeaderLeft).toHaveClass(
      pairedTextHeaders.headerClasses,
    );
  });
});
