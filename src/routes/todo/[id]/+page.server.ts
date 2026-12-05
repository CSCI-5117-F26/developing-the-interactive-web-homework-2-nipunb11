import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.ts';
import type { Todo } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.id });
	} catch {
		error(404, 'Not found');
	}

	const todo = await db.collection('todos').findOne({ _id, user_id: locals.user!.id });
	if (!todo) error(404, 'Not found');

	return { todo: EJSON.serialize(todo) as Todo };
};
