import { BlobPreconditionFailedError, get, put } from '@vercel/blob';
import { after } from 'next/server';

const counterPath = 'biglietto/aperture.json';

async function recordOpening() {
  const options = { access: 'private', abortSignal: AbortSignal.timeout(3000) };

  for (let attempt = 0; attempt < 4; attempt++) {
    const current = await get(counterPath, { ...options, useCache: false });
    const count = current ? (await new Response(current.stream).json()).aperture : 0;
    if (!Number.isSafeInteger(count) || count < 0 || count === Number.MAX_SAFE_INTEGER) {
      throw new Error('Conteggio del biglietto non valido.');
    }

    try {
      await put(counterPath, JSON.stringify({ aperture: count + 1 }), {
        ...options,
        contentType: 'application/json',
        allowOverwrite: Boolean(current),
        ...(current && { ifMatch: current.blob.etag }),
      });
      return;
    } catch (error) {
      const concurrentCreation = !current && /already exists/i.test(error.message);
      if (!(error instanceof BlobPreconditionFailedError) && !concurrentCreation) throw error;
    }
  }

  throw new Error('Aggiornamento concorrente del conteggio del biglietto.');
}

const redirectHeaders = {
  Location: '/',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex',
};

export function HEAD() {
  return new Response(null, { status: 302, headers: redirectHeaders });
}

export function GET(request) {
  const purpose = request.headers.get('sec-purpose') ?? request.headers.get('purpose') ?? '';
  const userAgent = request.headers.get('user-agent') ?? '';
  const blobConfigured = process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN;

  if (process.env.VERCEL_ENV === 'production'
      && blobConfigured
      && !/prefetch|prerender/i.test(purpose)
      && !/bot|crawler|spider|preview|whatsapp/i.test(userAgent)) {
    after(async () => {
      try {
        await recordOpening();
      } catch {
        console.warn('Conteggio di /biglietto non registrato.');
      }
    });
  }

  return HEAD();
}
