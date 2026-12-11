import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';

export class ScalesOnPressPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('scales-on-press');
  }
}

export const scalesOnPressPage = new ScalesOnPressPage();
