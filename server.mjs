import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import worker from './dist/server/index.js';

const publicOrigin = process.env.PUBLIC_ORIGIN
  ? new URL(process.env.PUBLIC_ORIGIN).origin
  : undefined;

createServer(async (incoming, outgoing) => {
  try {
    const method = incoming.method;
    const protocol = incoming.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
    const origin = publicOrigin ?? `${protocol}://${incoming.headers.host}`;
    if (!incoming.url?.startsWith('/')) {
      outgoing.writeHead(400).end();
      return;
    }
    const request = new Request(origin + incoming.url, {
      method,
      headers: incoming.headers,
      ...(method !== 'GET' && method !== 'HEAD' && {
        body: Readable.toWeb(incoming),
        duplex: 'half',
      }),
    });
    const reply = await worker.fetch(request, process.env);
    outgoing.writeHead(reply.status, Object.fromEntries(reply.headers));
    outgoing.end(Buffer.from(await reply.arrayBuffer()));
  } catch {
    console.error('Baywise request could not be handled');
    outgoing.writeHead(500).end('Internal server error');
  }
}).listen(Number(process.env.PORT || 8080), '0.0.0.0');
