import { AbstractUnitPageObject } from '@/tests/unit/support/page.base.ts';
import { within } from '@testing-library/vue';

export class PagePaginationOnScrollPage extends AbstractUnitPageObject {
  get mainContainer(): HTMLElement {
    return this.getByTestId('page-pagination-scroll');
  }
  get btnContainerLeft(): HTMLElement {
    return within(this.mainContainer).getByTestId('scroll-btn-container:left');
  }

  get btnContainerRight(): HTMLElement {
    return within(this.mainContainer).getByTestId('scroll-btn-container:right');
  }

  get scalesOnpress(): HTMLElement[] {
    return within(this.mainContainer).getAllByTestId('scales-on-press');
  }

  get allLinks(): HTMLElement[] {
    return within(this.mainContainer).getAllByTestId('pagination-link');
  }
  get scalesWhenPressContainerLeft(): HTMLElement | null {
    return within(this.btnContainerLeft).queryByTestId('scales-on-press');
  }

  get scalesWhenPressContainerRight(): HTMLElement | null {
    return within(this.btnContainerRight).queryByTestId('scales-on-press');
  }

  public btnAtIndex(index: number): HTMLElement {
    return this.getElementAtIndex(this.allLinks, index, 'Scroll Button Pagination');
  }
}

export const pagePaginationOnScrollPage = new PagePaginationOnScrollPage();
