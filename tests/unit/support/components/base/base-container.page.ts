import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';

export class BaseContainerPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('base-container-main');
  }
}

export const baseContainerPage = new BaseContainerPage();
