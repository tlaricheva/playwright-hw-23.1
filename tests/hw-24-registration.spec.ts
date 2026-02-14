import { test, expect } from '@playwright/test';

test.describe('HW 24.1 - Registration', () => {

  test('Positive registration', async ({ page }) => {
    await page.goto('https://qauto.forstudy.space/');
    await expect(page).toHaveURL(/qauto/);
 
await page.getByRole('button', { name: /sign in/i }).click();
await page.getByText('Registration').click();
await expect(page.getByRole('heading', { name: /registration/i })).toBeVisible();


    const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;

    
    await page.locator('#signupName').fill('Tanya');
await page.locator('#signupLastName').fill('QA');

    await page.locator('#signupEmail').fill(uniqueEmail);

   await page.locator('#signupPassword').fill('Qwerty123');
await page.locator('#signupRepeatPassword').fill('Qwerty123');
const registerBtn = page.getByRole('button', { name: /register/i });


await expect(registerBtn).toBeEnabled();
    await page.getByRole('button', { name: /register/i }).click();

    
    await expect(page.getByRole('dialog')).toBeHidden();

  });
  test('Negative - empty Name field', async ({ page }) => {

  await page.goto('https://qauto.forstudy.space/');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.getByText('Registration').click();
  await page.locator('#signupName').click();
await page.locator('#signupLastName').click(); 


  const uniqueEmail = `qa-tanya-${Date.now()}@test.com`;
  
  await page.locator('#signupLastName').fill('QA');
  await page.locator('#signupEmail').fill(uniqueEmail);
  await page.locator('#signupPassword').fill('Qwerty123');
  await page.locator('#signupRepeatPassword').fill('Qwerty123');

  
  await expect(page.getByText(/required/i)).toBeVisible();

});
test('Negative - empty Last Name field', async ({ page }) => {

  await page.goto('https://qauto.forstudy.space/');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.getByText('Registration').click();

  await page.locator('#signupName').fill('Tanya');

  await page.locator('#signupLastName').click();
  await page.locator('#signupName').click(); 

  const uniqueEmail = `qa-${Date.now()}@test.com`;

  await page.locator('#signupEmail').fill(uniqueEmail);
  await page.locator('#signupPassword').fill('Qwerty123');
  await page.locator('#signupRepeatPassword').fill('Qwerty123');

  await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();

});
test('Negative - invalid Email', async ({ page }) => {

  await page.goto('https://qauto.forstudy.space/');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.getByText('Registration').click();

  await page.locator('#signupName').fill('Tanya');
  await page.locator('#signupLastName').fill('QA');

  await page.locator('#signupEmail').fill('invalidemail'); 

  await page.locator('#signupPassword').fill('Qwerty123');
  await page.locator('#signupRepeatPassword').fill('Qwerty123');

  await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();

});
test('Negative - short Password', async ({ page }) => {

  await page.goto('https://qauto.forstudy.space/');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.getByText('Registration').click();

  const uniqueEmail = `qa-${Date.now()}@test.com`;

  await page.locator('#signupName').fill('Tanya');
  await page.locator('#signupLastName').fill('QA');
  await page.locator('#signupEmail').fill(uniqueEmail);

  await page.locator('#signupPassword').fill('Qwert1'); 
  await page.locator('#signupRepeatPassword').fill('Qwert1');

  await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();

});
test('Negative - passwords do not match', async ({ page }) => {

  await page.goto('https://qauto.forstudy.space/');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.getByText('Registration').click();

  const uniqueEmail = `qa-${Date.now()}@test.com`;

  await page.locator('#signupName').fill('Tanya');
  await page.locator('#signupLastName').fill('QA');
  await page.locator('#signupEmail').fill(uniqueEmail);

  await page.locator('#signupPassword').fill('Qwerty123');
  await page.locator('#signupRepeatPassword').fill('Different123');

  await expect(page.getByRole('button', { name: /register/i })).toBeDisabled();

});


});













