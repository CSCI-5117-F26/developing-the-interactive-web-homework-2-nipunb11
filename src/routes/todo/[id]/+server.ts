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

	const { text, done, category_id } = await request.json();
	const changes: Record<string, unknown> = {};
	if (text !== undefined) changes.text = text;
	if (done !== undefined) changes.done = done;
	if (category_id) changes.category_id = category_id;
	// empty string means no category
	const update = category_id === '' ? { $set: changes, $unset: { category_id: '' } } : { $set: changes };

	// user_id check so you can't edit someone else's todo
	const result = await db
		.collection('todos')
		.updateOne({ _id, user_id: locals.user!.id }, update);
	if (result.matchedCount === 0) error(404, 'Not found');

	return new Response(null, { status: 204 });
};
