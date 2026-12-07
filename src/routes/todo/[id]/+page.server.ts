import { error } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.server.ts';
import type { Category, Todo } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	let _id;
	try {
		_id = EJSON.deserialize({ $oid: params.id });
	} catch {
		error(404, 'Not found');
	}

	const user_id = locals.user!.id;
	const todo = await db.collection('todos').findOne({ _id, user_id });
	if (!todo) error(404, 'Not found');
	const categories = await db.collection('categories').find({ user_id }).sort({ name: 1 }).toArray();

	return {
		todo: EJSON.serialize(todo) as Todo,
		categories: EJSON.serialize(categories) as Category[]
	};
};
