import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import ScalesOnPress from '@components/motion/ScalesOnPress.vue';
import { type RenderResult, screen } from '@testing-library/vue';
import { describe, expect, test } from 'vitest';

const renderScalesOnPress = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(ScalesOnPress, options);

describe('Scales On Press - Unit Test Suite', (): void => {
  test('Default slot prints correct label text', async (): Promise<void> => {
    const label = 'Scale on press label';
    await renderScalesOnPress({
      slots: {
        default: label,
      },
    });

    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
