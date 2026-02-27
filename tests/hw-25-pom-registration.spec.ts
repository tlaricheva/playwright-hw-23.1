import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegistrationModal } from '../pages/RegistrationModal';

test.describe('HW 25.1 - Registration (POM)', () => {
  test('Positive registration', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    await modal.fill({
      name: 'Tanya',
      lastName: 'QA',
      email: uniqueEmail,
      password: 'Qwerty123',
      repeatPassword: 'Qwerty123',
    });

    await expect(modal.registerButton).toBeEnabled();
    await modal.submit();

    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('Negative - empty Name field', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    await modal.blurName(); 

    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    await modal.fill({
      lastName: 'QA',
      email: uniqueEmail,
      password: 'Qwerty123',
      repeatPassword: 'Qwerty123',
    });

    await expect(modal.registerButton).toBeDisabled();
    await expect(page.getByText(/required/i)).toBeVisible();
  });
    test('Negative - empty Last Name field', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    await modal.fill({
      name: 'Tanya',
      email: uniqueEmail,
      password: 'Qwerty123',
      repeatPassword: 'Qwerty123',
    });

    await expect(modal.registerButton).toBeDisabled();
  });

  test('Negative - invalid Email', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    await modal.fill({
      name: 'Tanya',
      lastName: 'QA',
      email: 'invalidemail',
      password: 'Qwerty123',
      repeatPassword: 'Qwerty123',
    });

    await expect(modal.registerButton).toBeDisabled();
  });

  test('Negative - short Password', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    await modal.fill({
      name: 'Tanya',
      lastName: 'QA',
      email: uniqueEmail,
      password: 'Qwert1',
      repeatPassword: 'Qwert1',
    });

    await expect(modal.registerButton).toBeDisabled();
  });

  test('Negative - passwords do not match', async ({ page }) => {
    const home = new HomePage(page);
    const modal = new RegistrationModal(page);

    await home.open();
    await home.openSignInModal();
    await modal.openRegistration();

    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    await modal.fill({
      name: 'Tanya',
      lastName: 'QA',
      email: uniqueEmail,
      password: 'Qwerty123',
      repeatPassword: 'Different123',
    });

    await expect(modal.registerButton).toBeDisabled();
  });

});


