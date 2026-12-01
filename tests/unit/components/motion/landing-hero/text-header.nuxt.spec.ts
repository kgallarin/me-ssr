import { createTextHeader } from '@/tests/factories/text-header.factory.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import TextHeaders from '@components/motion/landing-hero/TextHeaders.vue';
import type { RenderResult } from '@testing-library/vue';
import { beforeEach, describe, test, vi } from 'vitest';

const renderTextHeaders = (options = {}): Promise<RenderResult> =>
  renderAndInitializeStore(TextHeaders, options);
describe('Text Header - Unit Test Suite', (): void => {
  let pairedTextHeaders: ReturnType<typeof createTextHeader>;

  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();

    pairedTextHeaders = createTextHeader();

    const renderer = await renderTextHeaders({
      props: {
        pairedTextHeaders,
      },
    });
  });

  test('It mounts parent component properly', (): void => {});
});
