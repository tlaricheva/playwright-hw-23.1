import { test, expect } from '@playwright/test';
import path from 'path';
import { HomePage } from '../pages/HomePage';
import { RegistrationModal } from '../pages/RegistrationModal';

test('authenticate via registration', async ({ page }) => {
   const homePage = new HomePage(page);
   const registrationModal = new RegistrationModal(page);

await homePage.open();
await homePage.openSignInModal();
await registrationModal.openRegistration();
const user = {
  name: 'Test',
  lastName: 'User',
  email: `qa-${Date.now()}@test.com`,
  password: 'Password123!',
  repeatPassword: 'Password123!',
  };
  await registrationModal.fill(user);
  await registrationModal.submit();

  await expect(page).toHaveURL(/garage/);

  await page.context().storageState({ 
    path: path.resolve('playwright/.auth/user.json') });
 });
 






