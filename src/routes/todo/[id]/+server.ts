import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.ts';
import type { RequestHandler } from './$types';

export const PATCH: RequestHandler = async ({ request, params, locals }) => {
	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.id });
	} catch {
		error(404, 'Not found');
	}

	const { text, done } = await request.json();
	const changes: Record<string, unknown> = {};
	if (text !== undefined) changes.text = text;
	if (done !== undefined) changes.done = done;

	// user_id check so you can't edit someone else's todo
	const result = await db
		.collection('todos')
		.updateOne({ _id, user_id: locals.user!.id }, { $set: changes });
	if (result.matchedCount === 0) error(404, 'Not found');

	return new Response(null, { status: 204 });
};
