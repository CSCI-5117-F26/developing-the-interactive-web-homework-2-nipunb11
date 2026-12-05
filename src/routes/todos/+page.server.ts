import { db, EJSON } from '#lib/mongo.server.ts';
import type { Todo } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const todos = await db
		.collection('todos')
		.find({ user_id: locals.user!.id, done: false })
		.sort({ created_at: -1 })
		.toArray();
	return { todos: EJSON.serialize(todos) as Todo[] };
};
