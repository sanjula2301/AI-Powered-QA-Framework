const { test, expect } = require('@playwright/test');

test.describe('Posts API', () => {

  test('GET all posts returns 200', async ({ request }) => {
    const response = await request.get('/posts');
    expect(response.status()).toBe(200);
  });

  test('GET all posts returns an array', async ({ request }) => {
    const response = await request.get('/posts');
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('GET single post returns correct id', async ({ request }) => {
    const response = await request.get('/posts/1');
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
    expect(body).toHaveProperty('userId');
  });

  test('POST create a new post', async ({ request }) => {
    const response = await request.post('/posts', {
      data: {
        title: 'AI QA Test Post',
        body: 'Created by automated test',
        userId: 1,
      }
    });
    const body = await response.json();
    expect(response.status()).toBe(201);
    expect(body.title).toBe('AI QA Test Post');
  });

  test('DELETE a post returns 200', async ({ request }) => {
    const response = await request.delete('/posts/1');
    expect(response.status()).toBe(200);
  });

});
