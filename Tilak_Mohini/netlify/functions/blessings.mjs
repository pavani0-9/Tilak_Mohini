import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const allowedTags = new Set([
  '🪷 Mangalashasanam',
  '💐 Best Wishes',
  '🪔 Shubh Vivah',
  '✨ Eternal Love',
  '🎊 Hearty Congratulations'
]);

const respond = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });

export default async (request) => {
  const store = getStore('wedding-blessings');

  if (request.method === 'GET') {
    const { blobs } = await store.list({ prefix: 'blessing:' });
    const entries = await Promise.all(
      blobs.map(({ key }) => store.get(key, { type: 'json' }))
    );
    const blessings = entries
      .filter((entry) => entry && typeof entry === 'object')
      .sort((left, right) => right.timestamp.localeCompare(left.timestamp));

    return respond(blessings);
  }

  if (request.method !== 'POST') {
    return respond({ error: 'Method not allowed.' }, 405);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return respond({ error: 'Expected a JSON request.' }, 415);
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 4096) {
    return respond({ error: 'The blessing is too large.' }, 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return respond({ error: 'Invalid JSON request.' }, 400);
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond({ error: 'Invalid blessing.' }, 400);
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const relationOrCity =
    typeof payload.relationOrCity === 'string'
      ? payload.relationOrCity.trim()
      : 'Well-wisher';
  const tag = typeof payload.tag === 'string' ? payload.tag : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (
    name.length === 0 ||
    name.length > 80 ||
    relationOrCity.length > 120 ||
    !allowedTags.has(tag) ||
    message.length === 0 ||
    message.length > 1000
  ) {
    return respond({ error: 'Please check the name, theme, and message length.' }, 400);
  }

  const blessing = {
    id: randomUUID(),
    name,
    relationOrCity: relationOrCity || 'Well-wisher',
    message,
    tag,
    timestamp: new Date().toISOString(),
    likes: 0
  };

  await store.setJSON(`blessing:${blessing.id}`, blessing, { onlyIfNew: true });

  return respond(blessing, 201);
};
