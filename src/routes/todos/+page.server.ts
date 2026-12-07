import { db, EJSON } from '#lib/mongo.server.ts';
import type { Category, Todo } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user_id = locals.user!.id;
	const todos = await db
		.collection('todos')
		.find({ user_id, done: false })
		.sort({ created_at: -1 })
		.toArray();
	const categories = await db.collection('categories').find({ user_id }).sort({ name: 1 }).toArray();
	return {
		todos: EJSON.serialize(todos) as Todo[],
		categories: EJSON.serialize(categories) as Category[]
	};
};
