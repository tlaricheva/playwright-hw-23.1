import { test, expect } from './fixtures';

test('user should be on garage page', async ({ userGaragePage }) => {
  await expect(userGaragePage['page']).toHaveURL(/.*\/garage/);
});
