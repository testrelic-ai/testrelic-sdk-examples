import { test, expect } from './fixtures';

test.describe('Parameterized Tests — test.each', { tag: ['@api', '@parameterized'] }, () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  // ── Row arrays: every row becomes one test case ──────────────────────
  const collectionCases: [string, number][] = [
    ['posts', 100],
    ['comments', 500],
    ['albums', 100],
    ['photos', 5000],
    ['todos', 200],
  ];

  test
    .each(collectionCases)('GET /%s — collection returns %s items', async ({ request }, [collection, expectedCount]) => {
      const response = await request.get(`${BASE_URL}/${collection}`);
      expect(response.status()).toBe(200);

      const items = await response.json();
      expect(items).toBeInstanceOf(Array);
      expect(items.length).toBe(expectedCount);
    });

  // ── Object rows: named properties, %prop placeholders in the title ───
  const userCases = [
    { id: 1, name: 'Leanne Graham', username: 'Bret' },
    { id: 2, name: 'Ervin Howell', username: 'Antonette' },
    { id: 3, name: 'Clementine Bauch', username: 'Robin' },
  ];

  test
    .each(userCases)('GET /users/%id — %username has the expected profile', async ({ request }, user) => {
      const response = await request.get(`${BASE_URL}/users/${user.id}`);
      expect(response.status()).toBe(200);

      const actual = await response.json();
      expect(actual.id).toBe(user.id);
      expect(actual.name).toBe(user.name);
      expect(actual.username).toBe(user.username);
    });

  // ── Parameterized HTTP method + payload + expected status ────────────
  type MethodCase = {
    method: 'get' | 'post' | 'put' | 'patch' | 'delete';
    url: string;
    data?: Record<string, unknown>;
    expected: number;
  };

  const methodCases: MethodCase[] = [
    { method: 'get', url: '/posts/1', expected: 200 },
    {
      method: 'post',
      url: '/posts',
      data: { title: 'Parameterized POST', body: 'Payload driven by test.each', userId: 1 },
      expected: 201,
    },
    {
      method: 'put',
      url: '/posts/1',
      data: { id: 1, title: 'Parameterized PUT', body: 'Full replace payload', userId: 1 },
      expected: 200,
    },
    { method: 'patch', url: '/posts/1', data: { title: 'Parameterized PATCH' }, expected: 200 },
    { method: 'delete', url: '/posts/1', expected: 200 },
  ];

  test
    .each(methodCases)('%method %url returns %expected', async ({ request }, tc) => {
      const response = tc.data
        ? await request[tc.method](`${BASE_URL}${tc.url}`, { data: tc.data })
        : await request[tc.method](`${BASE_URL}${tc.url}`);
      expect(response.status()).toBe(tc.expected);
    });

  // ── Parameterized query strings ──────────────────────────────────────
  const filterCases = [
    { query: 'userId=1', expected: 10 },
    { query: 'userId=3', expected: 10 },
    { query: 'userId=99999', expected: 0 },
  ];

  test
    .each(filterCases)('GET /posts?%query → %expected posts', async ({ request }, tc) => {
      const response = await request.get(`${BASE_URL}/posts?${tc.query}`);
      expect(response.status()).toBe(200);

      const posts = await response.json();
      expect(posts.length).toBe(tc.expected);
    });
});
