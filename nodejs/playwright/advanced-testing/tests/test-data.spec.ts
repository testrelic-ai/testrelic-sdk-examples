import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

test.describe('Test Data — External JSON Files', { tag: ['@api', '@test-data'] }, () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';
  const dataDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'test-data');

  function readJson<T>(file: string): T {
    return JSON.parse(readFileSync(path.join(dataDir, file), 'utf8')) as T;
  }

  // Every entry in the data file becomes one test case — add a row to
  // users.json and a new test appears, no code change needed.
  interface UserCase {
    id: number;
    name: string;
    username: string;
    email: string;
  }

  const userCases: UserCase[] = readJson<UserCase[]>('users.json');

  test
    .each(userCases)('user %id — profile matches the data file', async ({ request }, user) => {
      const response = await request.get(`${BASE_URL}/users/${user.id}`);
      expect(response.status()).toBe(200);

      const actual = await response.json();
      expect(actual.name).toBe(user.name);
      expect(actual.username).toBe(user.username);
      expect(actual.email).toBe(user.email);
    });

  // Filter expectations also come from a data file.
  interface FilterCase {
    query: string;
    expectedCount: number;
  }

  const filterCases: FilterCase[] = readJson<FilterCase[]>('post-filters.json');

  test
    .each(filterCases)('GET /posts?%query → %expectedCount posts', async ({ request }, tc) => {
      const response = await request.get(`${BASE_URL}/posts?${tc.query}`);
      expect(response.status()).toBe(200);

      const posts = await response.json();
      expect(posts.length).toBe(tc.expectedCount);
    });

  test('the data file itself is attached to the report', async ({ request }, testInfo) => {
    testInfo.attach('users.json', {
      body: readFileSync(path.join(dataDir, 'users.json'), 'utf8'),
      contentType: 'application/json',
    });

    // One real API call so the test also has a tracked request in the timeline.
    const response = await request.get(`${BASE_URL}/users/${userCases[0].id}`);
    expect(response.status()).toBe(200);
  });
});
