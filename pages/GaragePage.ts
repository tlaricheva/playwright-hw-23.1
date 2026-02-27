import { Page, expect } from '@playwright/test';

export class GaragePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/garage');
    await expect(this.page).toHaveURL(/.*\/garage/);
  }
}
