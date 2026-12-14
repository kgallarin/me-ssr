import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class BaseImagePage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('base-image');
  }

  get querySkeletonAnimation(): HTMLElement | null {
    return within(this.mainContainer).queryByTestId('skeleton-main');
  }

  get imageMain(): HTMLElement {
    return within(this.mainContainer).getByTestId('image-main');
  }
}

export const baseImagePage = new BaseImagePage();
