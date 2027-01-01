import { test, expect } from './fixtures';

test.describe('Soft Assertions and Polling', { tag: ['@api', '@soft-assertions'] }, () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  test('expect.soft — every check runs, all results are reported', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);
    const user = await response.json();

    // Unlike expect(), a failed soft assertion does not stop the test:
    // every check below runs, and the report lists all failures together.
    expect.soft(response.status()).toBe(200);
    expect.soft(user.name).toBe('Leanne Graham');
    expect.soft(user.username).toBe('Bret');
    expect.soft(user.email).toBe('Sincere@april.biz');
    expect.soft(user.address.city).toBe('Gwenborough');
    expect.soft(user.company.name).toBe('Romaguera-Crona');
  });

  test('expect.poll — wait until the assertion becomes true', async ({ request }) => {
    // JSONPlaceholder answers on the first poll; expect.poll still
    // demonstrates the pattern for eventually-consistent resources.
    await expect
      .poll(
        async () => {
          const response = await request.get(`${BASE_URL}/posts/1`);
          return response.status();
        },
        { timeout: 5_000, intervals: [200, 500] },
      )
      .toBe(200);
  });

  test('test.step — named sub-steps group the work of one test', async ({ request }) => {
    let createdId: number | undefined;

    await test.step('create a post', async () => {
      const response = await request.post(`${BASE_URL}/posts`, {
        data: { title: 'Stepped Post', body: 'Created inside test.step', userId: 1 },
      });
      expect(response.status()).toBe(201);

      const created = await response.json();
      createdId = created.id;
    });

    await test.step('verify the created post', async () => {
      expect(createdId).toBe(101);

      const response = await request.get(`${BASE_URL}/posts/${createdId}`);
      expect(response.status()).toBe(200);
    });

    await test.step('remove the post', async () => {
      const response = await request.delete(`${BASE_URL}/posts/${createdId}`);
      expect(response.status()).toBe(200);
    });
  });

  test('soft assertions collect every failure — test.fail() demo', async ({ request }) => {
    // Marked as expected-to-fail, like the api-testing example: the suite
    // stays green, but the report captures every failed soft assertion
    // (expected vs actual) in a single step instead of stopping at the first.
    test.fail();

    const response = await request.get(`${BASE_URL}/users/1`);
    const user = await response.json();

    expect.soft(user.name).toBe('A Different Name');
    expect.soft(user.username).toBe('a-different-username');
    expect.soft(user.id).toBe(999);
  });
});
