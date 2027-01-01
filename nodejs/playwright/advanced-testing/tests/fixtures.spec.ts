import { test as base, expect } from './fixtures';

type Post = { id: number; title: string; body: string; userId: number };

/**
 * Sample fixtures extending the TestRelic API fixture:
 *  - apiBase:     the base URL, so tests never hard-code it
 *  - resource:    a plain value fixture, scoped per-describe with test.use()
 *  - createdPost: an async fixture with setup (before) and teardown (after)
 */
const test = base.extend<{ apiBase: string; resource: string; createdPost: Post }>({
  apiBase: async ({}, use) => {
    await use('https://jsonplaceholder.typicode.com');
  },

  resource: 'posts',

  createdPost: async ({ request, apiBase }, use) => {
    // Setup — runs before the test
    const response = await request.post(`${apiBase}/posts`, {
      data: {
        title: 'Fixture Post',
        body: 'Created by the setup step of the createdPost fixture',
        userId: 1,
      },
    });
    expect(response.status()).toBe(201);
    const post = (await response.json()) as Post;

    await use(post);

    // Teardown — runs after the test, even when the test fails
    const deleteResponse = await request.delete(`${apiBase}/posts/${post.id}`);
    expect(deleteResponse.status()).toBe(200);
  },
});

test.describe('Custom Fixtures', { tag: ['@api', '@fixtures'] }, () => {
  test('apiBase fixture — tests resolve the base URL from one place', async ({ request, apiBase }) => {
    const response = await request.get(`${apiBase}/posts/1`);
    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.userId).toBe(1);
  });

  test('createdPost fixture — setup creates, teardown cleans up', async ({ createdPost }) => {
    expect(createdPost.id).toBe(101);
    expect(createdPost.title).toBe('Fixture Post');
    expect(createdPost.userId).toBe(1);
  });

  test('createdPost fixture — the resource is available while the test runs', async ({
    request,
    apiBase,
    createdPost,
  }) => {
    const response = await request.get(`${apiBase}/posts/${createdPost.id}`);
    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.userId).toBe(createdPost.userId);
  });

  test.describe('resource fixture scoped with test.use()', () => {
    test.use({ resource: 'comments' });

    test('test.use overrides the fixture value inside this describe only', async ({
      request,
      apiBase,
      resource,
    }) => {
      expect(resource).toBe('comments');

      const response = await request.get(`${apiBase}/${resource}/1`);
      expect(response.status()).toBe(200);

      const comment = await response.json();
      expect(comment.postId).toBe(1);
    });
  });
});
