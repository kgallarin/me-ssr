import { baseInputPage } from '@/tests/unit/support/components/base/base-input.page.ts';
import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import BaseInput from '@components/base/BaseInput.vue';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const renderBaseInput = (options = {}) =>
  renderAndInitializeStore(BaseInput, options);
describe('Text Input - Unit Test Suite', (): void => {
  beforeEach(async (): Promise<void> => {
    vi.clearAllMocks();
    await renderBaseInput();
  });

  test('Text input is visible by default', (): void => {
    expect(baseInputPage.textInput).toBeInTheDocument();
  });

  test('Textarea is visible when type is "textarea"', async (): Promise<void> => {
    await renderBaseInput({
      props: {
        type: 'textarea',
      },
    });

    expect(baseInputPage.textareaInput).toBeInTheDocument();
  });

  test('Renders correct label', async (): Promise<void> => {
    const label = 'Test label';
    await renderBaseInput({
      props: {
        label,
      },
    });

    expect(baseInputPage.inputLabel.textContent).toEqual(label);
  });

  test('Errors are visible when present', async (): Promise<void> => {
    const error = 'field is required';
    await renderBaseInput({
      props: {
        error,
      },
    });

    expect(baseInputPage.inputError).toBeInTheDocument();
    expect(baseInputPage.inputError.textContent).toEqual(error);
  });
});
