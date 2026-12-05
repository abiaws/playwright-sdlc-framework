import { test, expect } from '@playwright/test';

test('returns 404 when fetching a non-existent booking', async ({ request }) => {
  const response = await request.get('/booking/999999999');

  expect(response.status()).toBe(404);
});
