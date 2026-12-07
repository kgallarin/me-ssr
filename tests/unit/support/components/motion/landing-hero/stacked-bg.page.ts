import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';

export class StackedBgUnitPage extends AbstractUnitPageObject {
  get stackedBgContainer(): HTMLElement[] {
    return this.getAllByTestId('stacked-bg');
  }

  public getStackedBgCointainerByIndex(index: number): HTMLElement {
    return this.getElementAtIndex(this.stackedBgContainer, index, 'Stacked Bg');
  }
}

export const stackedBgUnitPage = new StackedBgUnitPage();
