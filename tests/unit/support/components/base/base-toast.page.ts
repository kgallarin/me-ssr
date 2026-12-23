import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class BaseToastPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('toast-container');
  }

  get toastDefaultSlot(): HTMLElement {
    return within(this.mainContainer).getByTestId('toast-slot-default');
  }

  get toastDefaultSlotIcon(): HTMLElement {
    return within(this.toastDefaultSlot).getByTestId('toast-icon');
  }

  get toastNamedSlot(): HTMLElement {
    return within(this.mainContainer).getByTestId('toast-slot');
  }
}
