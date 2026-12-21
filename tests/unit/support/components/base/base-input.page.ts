import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class BaseInputPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('input-main');
  }

  get inputLabel(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-label');
  }

  get textareaInput(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-textarea');
  }

  get textInput(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-text');
  }

  get inputError(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-error');
  }
}

export const baseInputPage = new BaseInputPage();
