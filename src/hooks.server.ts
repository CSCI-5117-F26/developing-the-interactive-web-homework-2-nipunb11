import { redirect } from '@sveltejs/kit';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';
import { auth } from '#lib/auth.server.ts';

export async function handle({ event, resolve }) {
	const session = await auth.api.getSession({ headers: event.request.headers });
	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	const path = event.url.pathname;
	if (!event.locals.user && path !== '/' && !path.startsWith('/api/auth')) redirect(303, '/');
	if (event.locals.user && path === '/') redirect(303, '/todos');

	return svelteKitHandler({ event, resolve, auth, building });
}
