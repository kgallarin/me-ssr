import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';

export class StackedBgUnitPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('stacked-bg');
  }
}

export const stackedBgUnitPage = new StackedBgUnitPage();
