import { error } from '@sveltejs/kit';
import { db } from '#lib/mongo.server.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals }) => {
	const { text, category_id } = await request.json();
	if (!text?.trim()) error(400, 'Todo text is empty');

	await db.collection('todos').insertOne({
		user_id: locals.user!.id,
		text,
		done: false,
		created_at: new Date(),
		...(category_id && { category_id })
	});
	return new Response(null, { status: 201 });
};
