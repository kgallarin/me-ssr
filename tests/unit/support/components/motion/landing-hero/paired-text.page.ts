import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class PairedTextUnitPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('paired-text');
  }

  get hoverableLeft(): HTMLElement {
    return within(this.mainContainer).getByTestId('hoverable-left');
  }

  get textLeft(): HTMLElement {
    return within(this.mainContainer).getByTestId('text-left');
  }

  get hoverableRight(): HTMLElement {
    return within(this.mainContainer).getByTestId('hoverable-right');
  }

  get textRight(): HTMLElement {
    return within(this.mainContainer).getByTestId('text-right');
  }
}

export const pairedTextUnitPage = new PairedTextUnitPage();
