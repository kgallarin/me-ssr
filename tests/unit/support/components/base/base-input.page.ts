import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class BaseInputPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('input-main');
  }

  get inputLabel(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-label');
  }

  getTextarea(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-textarea');
  }

  getTextInput(): HTMLElement {
    return within(this.mainContainer).getByTestId('input-text');
  }
}

export const baseInputPage = new BaseInputPage();
