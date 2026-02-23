import { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async openSignInModal() {
    await this.page.getByRole('button', { name: /sign in/i }).click();
  }
}
