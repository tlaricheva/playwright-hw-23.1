import { expect, Locator, Page } from '@playwright/test';

export type RegistrationUser = {
  name?: string;
  lastName?: string;
  email?: string;
  password?: string;
  repeatPassword?: string;
};

export class RegistrationModal {
  readonly registerButton: Locator;

  constructor(private readonly page: Page) {
    this.registerButton = page.getByRole('button', { name: /register/i });
  }

  async openRegistration() {
    await this.page.getByText('Registration').click();
    await expect(
      this.page.getByRole('heading', { name: /registration/i })
    ).toBeVisible();
  }

  async fill(user: RegistrationUser) {
    if (user.name !== undefined)
      await this.page.locator('#signupName').fill(user.name);

    if (user.lastName !== undefined)
      await this.page.locator('#signupLastName').fill(user.lastName);

    if (user.email !== undefined)
      await this.page.locator('#signupEmail').fill(user.email);

    if (user.password !== undefined)
      await this.page.locator('#signupPassword').fill(user.password);

    if (user.repeatPassword !== undefined)
      await this.page.locator('#signupRepeatPassword').fill(
        user.repeatPassword
      );
  }

  async blurName() {
    await this.page.locator('#signupName').click();
    await this.page.locator('#signupLastName').click();
  }

  async submit() {
    await this.registerButton.click();
  }
}
