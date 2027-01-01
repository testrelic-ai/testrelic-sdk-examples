import { test, expect } from './fixtures';

test.describe('Test Lifecycle Control', { tag: ['@api', '@lifecycle'] }, () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  test.describe('serial mode — order matters, a failure stops the chain', () => {
    test.describe.configure({ mode: 'serial' });

    let firstId: number | undefined;

    test('step 1 — create a post', async ({ request }) => {
      const response = await request.post(`${BASE_URL}/posts`, {
        data: { title: 'Serial Chain Post', body: 'Created by the first serial test', userId: 1 },
      });
      expect(response.status()).toBe(201);

      firstId = (await response.json()).id;
    });

    test('step 2 — read back what step 1 created (runs only if step 1 passed)', async ({ request }) => {
      expect(firstId).toBe(101);

      const response = await request.get(`${BASE_URL}/posts/1`);
      expect(response.status()).toBe(200);
    });
  });

  test('conditional skip — test.skip(condition, reason) inside the test body', async ({ request }) => {
    // Flip the flag to false to run the check instead of skipping it.
    const skipWhen = true;
    test.skip(skipWhen, 'payload validation is not supported by JSONPlaceholder');

    const response = await request.get(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);
  });

  test
    .fixme('known issue — demo of a test parked for a known defect')('fixme tests do not run, so their failure cannot fail the suite', async ({ request }) => {
      // Intentionally wrong: fixme means "known to be broken, don't run it".
      const response = await request.get(`${BASE_URL}/posts/1`);
      expect(response.status()).toBe(404);
    });

  test('annotations — attach metadata that shows up in the report', {
    annotations: [
      { type: 'issue', description: 'JSONPlaceholder write simulation: POST /posts always returns id 101' },
      { type: 'documentation', description: 'https://jsonplaceholder.typicode.com/' },
    ],
  }, async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
      data: { title: 'Annotated Post', body: 'Demonstrating test annotations', userId: 1 },
    });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created.id).toBe(101);
  });

  test('test.slow() — triple the timeout for a deliberately slow check', async () => {
    test.slow(); // 30s timeout becomes 90s for this test only

    // No network call needed: the point is the timeout behaviour, not the payload.
    await new Promise((resolve) => setTimeout(resolve, 100));
  });
});
