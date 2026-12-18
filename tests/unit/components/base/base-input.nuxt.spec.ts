import { renderAndInitializeStore } from '@/tests/unit/support/render.support.ts';
import BaseInput from '@components/base/BaseInput.vue';
import { beforeEach, describe, test } from 'vitest';

const renderBaseInput = (options = {}) =>
  renderAndInitializeStore(BaseInput, options);
describe('Text Input - Unit Test Suite', (): void => {
  beforeEach(async () => {
    await renderBaseInput();
  });
  test('', () => {});
});
