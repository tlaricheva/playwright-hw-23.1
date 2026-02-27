import { test, expect } from './fixtures';

test('should display mocked profile name', async  ({ authPage }) => {
    const page = authPage;
    await page.route('**/api/users/profile', async route => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      status: 'ok',
      data: {
        name: 'Mocked Name',
        lastName: 'Mocked LastName',
      },
    }),
  });
});
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Garage' })).toBeVisible();
    
  await page.route('**/api/users/profile', async route => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      status: 'ok',
      data: {
        name: 'Mocked Name',
        lastName: 'Mocked LastName',
      },
    }),
  });
});

await page.locator('.sidebar').getByRole('link', { name: 'Profile' }).click();
await expect(page).toHaveURL(/\/profile/);
await expect(page.getByText('Mocked Name')).toBeVisible();
await expect(page.getByText('Log out')).toBeVisible();

});
















