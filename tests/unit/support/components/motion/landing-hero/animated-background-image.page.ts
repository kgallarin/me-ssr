import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';

export class AnimatedBackgroundImagePage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('animated-background-image');
  }
}

export const animatedBackgroundImagePage = new AnimatedBackgroundImagePage();
