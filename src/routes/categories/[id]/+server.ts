import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.ts';
import type { RequestHandler } from './$types';

export const DELETE: RequestHandler = async ({ params, locals }) => {
	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.id });
	} catch {
		error(404, 'Not found');
	}

	const user_id = locals.user!.id;
	const result = await db.collection('categories').deleteOne({ _id, user_id });
	if (result.deletedCount === 0) error(404, 'Not found');

	// todos stay, they just lose the category
	await db
		.collection('todos')
		.updateMany({ user_id, category_id: params.id }, { $unset: { category_id: '' } });

	return new Response(null, { status: 204 });
};
