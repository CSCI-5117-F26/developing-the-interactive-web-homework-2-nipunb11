import { error } from '@sveltejs/kit';
import { db } from '#lib/mongo.server.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals }) => {
	const { name } = await request.json();
	if (!name?.trim()) error(400, 'Category name is empty');

	await db.collection('categories').insertOne({ user_id: locals.user!.id, name });
	return new Response(null, { status: 201 });
};
