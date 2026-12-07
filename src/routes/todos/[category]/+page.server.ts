import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.ts';
import type { Category, Todo } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.category });
	} catch {
		error(404, 'Not found');
	}

	const user_id = locals.user!.id;
	const category = await db.collection('categories').findOne({ _id, user_id });
	if (!category) error(404, 'Not found');

	const todos = await db
		.collection('todos')
		.find({ user_id, done: false, category_id: params.category })
		.sort({ created_at: -1 })
		.toArray();
	return {
		category: EJSON.serialize(category) as Category,
		todos: EJSON.serialize(todos) as Todo[]
	};
};
