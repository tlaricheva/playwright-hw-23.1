import { test as base, Page } from '@playwright/test';
import { GaragePage } from '../pages/GaragePage';
type Fixtures = {
    authPage: Page;
  userGaragePage: GaragePage;
};

export const test = base.extend<Fixtures>({
    authPage: async ({ page }, use) => {
    await use(page);
  },
  userGaragePage: async ({ page }, use) => {
    const garagePage = new GaragePage(page);
    await garagePage.open();
    await use(garagePage);
  },
});

export const expect = base.expect;

