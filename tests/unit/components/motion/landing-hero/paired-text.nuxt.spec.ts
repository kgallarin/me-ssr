import { createPairedText } from '@/tests/factories/paired-text.factory.ts';
import { pairedTextUnitPage } from '@/tests/unit/support/components/motion/landing-hero/paired-text.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import PairedText from '@components/motion/landing-hero/PairedText.vue';
import { userEvent } from '@testing-library/user-event';
import { type RenderResult } from '@testing-library/vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderPairedText = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(PairedText, options);

describe('Paired Text - Unit Test Suite', (): void => {
  let pairedTextsProps: ReturnType<typeof createPairedText>;
  let emitted: RenderResult['emitted'] | undefined;

  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    pairedTextsProps = createPairedText();

    const renderer = await renderPairedText({
      props: {
        pairedTextsProps,
      },
    });

    // parentheses force expression parsing
    ({ emitted } = renderer);
  });

  describe('Text and classes matching', (): void => {
    test('Mounts properly when mounted', (): void => {
      expect(pairedTextUnitPage.mainContainer).toBeInTheDocument();
    });

    test('Having correct computed classes container', async (): Promise<void> => {
      expect(pairedTextUnitPage.mainContainer).toHaveClass(
        pairedTextsProps.classes.container,
      );
    });

    test('Text left has correct classes and text', async (): Promise<void> => {
      expect(pairedTextUnitPage.textLeft).toHaveClass(
        pairedTextsProps.classes.leftPair,
      );
      expect(pairedTextUnitPage.textLeft).toHaveTextContent(
        pairedTextsProps.textContent.left,
      );
    });

    test('Text right has correct classes and text', async (): Promise<void> => {
      expect(pairedTextUnitPage.textRight).toHaveClass(
        pairedTextsProps.classes.rightPair,
      );
      expect(pairedTextUnitPage.textRight).toHaveTextContent(
        pairedTextsProps.textContent.right,
      );
    });
  });

  describe('Event Handlers', (): void => {
    test('Hovering text left emits correct event', async (): Promise<void> => {
      await userEvent.hover(pairedTextUnitPage.hoverableLeft);

      expect(emitted?.()).toHaveProperty('textHoverLeft');
    });

    test('Unhovering text left emits correct event', async (): Promise<void> => {
      await userEvent.unhover(pairedTextUnitPage.hoverableLeft);

      expect(emitted?.()).toHaveProperty('textHoverLeave');
    });

    test('Hovering text right emits correct event', async (): Promise<void> => {
      await userEvent.hover(pairedTextUnitPage.hoverableRight);

      expect(emitted?.()).toHaveProperty('textHoverRight');
    });

    test('Unhovering text right emits correct event', async (): Promise<void> => {
      await userEvent.unhover(pairedTextUnitPage.hoverableRight);

      expect(emitted?.()).toHaveProperty('textHoverLeave');
    });
  });

  describe('Style Handlers when hovered', (): void => {
    test('Transition Ease out has correct values for left and right text pair', (): void => {
      expect(pairedTextUnitPage.textLeft).toHaveStyle({
        transition: '-webkit-text-stroke 0.8s ease-out',
      });
      expect(pairedTextUnitPage.textRight).toHaveStyle({
        transition: '-webkit-text-stroke 0.8s ease-out',
      });
    });
    test('Hovering text left gets correct styles', async (): Promise<void> => {
      await userEvent.hover(pairedTextUnitPage.hoverableLeft);

      expect(pairedTextUnitPage.hoverableLeft).toHaveStyle({
        webkitTextStroke: '0.4px currentColor',
      });
    });
  });
});
