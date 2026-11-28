import { assetPath, byteRange, isImmutable } from './site.ts';

interface Env {
	ASSETS: Fetcher;
}

const IMMUTABLE_CACHE_CONTROL = 'public, max-age=31536000, immutable';

async function notFound(env: Env, url: URL): Promise<Response> {
	const index = await env.ASSETS.fetch(new URL('/index.html', url));
	return new Response(index.body, { status: 404, headers: index.headers });
}

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);
		if (url.protocol === 'http:') {
			url.protocol = 'https:';
			return Response.redirect(url.href, 301);
		}
		if (url.hostname.startsWith('www.')) {
			if (url.pathname.startsWith('/api/')) {
				return new Response('Not Found', { status: 404 });
			}
			return Response.redirect(`https://${url.hostname.slice(4)}${url.pathname}`, 301);
		}
		if (request.method !== 'GET' && request.method !== 'HEAD') {
			return notFound(env, url);
		}

		const { pathname } = url;
		url.pathname = assetPath(pathname);
		const assetRequest = new Request(url, request);
		assetRequest.headers.delete('Range');
		const asset = await env.ASSETS.fetch(assetRequest);
		if (asset.status === 404) {
			return notFound(env, url);
		}

		const headers = new Headers(asset.headers);
		if (isImmutable(pathname) && (asset.ok || asset.status === 304)) {
			headers.set('Cache-Control', IMMUTABLE_CACHE_CONTROL);
		}
		if (asset.status !== 200) {
			return new Response(asset.body, { status: asset.status, headers });
		}
		headers.set('Accept-Ranges', 'bytes');
		const range = request.headers.get('Range');
		const ifRange = request.headers.get('If-Range');
		if (!range || request.method !== 'GET' || (ifRange !== null && ifRange !== headers.get('ETag'))) {
			return new Response(asset.body, { headers });
		}
		const body = await asset.arrayBuffer();
		const bytes = byteRange(range, body.byteLength);
		if (bytes === 'unsatisfiable') {
			return new Response(null, {
				status: 416,
				headers: { 'Content-Range': `bytes */${body.byteLength}` },
			});
		}
		if (!bytes) {
			return new Response(body, { headers });
		}
		headers.set('Content-Range', `bytes ${bytes[0]}-${bytes[1]}/${body.byteLength}`);
		return new Response(body.slice(bytes[0], bytes[1] + 1), { status: 206, headers });
	},
} satisfies ExportedHandler<Env>;
