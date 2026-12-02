import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class TextHeaderUnitPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('text-headers');
  }

  get textHeaderLeft(): HTMLElement {
    return within(this.mainContainer).getByTestId('text-left');
  }

  get textHeaderRight(): HTMLElement {
    return within(this.mainContainer).getByTestId('text-right');
  }

  get subText(): HTMLElement {
    return within(this.mainContainer).getByTestId('sub-text');
  }
}

export const textHeadersUnitPage = new TextHeaderUnitPage();
