import { test, expect } from '@playwright/test';

test.describe('Cars API', () => {
  test('POST /api/cars - positive', async ({ playwright }) => {
const request = await playwright.request.newContext({
  baseURL: 'https://qauto.forstudy.space',
  storageState: 'playwright/.auth/user.json',
});
 const response = await request.post('/api/cars', {
          data: {
        carBrandId: 1,
        carModelId: 1,
        mileage: 100,
      },
    });
expect(response.status()).toBe(201);

const body = await response.json();
expect(body.status).toBe('ok');
  });
  test('POST /api/cars - negative without mileage', async ({ playwright }) => {
  const request = await playwright.request.newContext({
    baseURL: 'https://qauto.forstudy.space',
    storageState: 'playwright/.auth/user.json',
  });

  const response = await request.post('/api/cars', {
    data: {
      carBrandId: 1,
      carModelId: 1,
      
    },
  });

  expect(response.status()).toBe(400);
});
test('POST /api/cars - negative invalid mileage', async ({ playwright }) => {
  const request = await playwright.request.newContext({
    baseURL: 'https://qauto.forstudy.space',
    storageState: 'playwright/.auth/user.json',
  });

  const response = await request.post('/api/cars', {
    data: {
      carBrandId: 1,
      carModelId: 1,
      mileage: -100,
    },
  });

  expect(response.status()).toBe(400);
});
});


