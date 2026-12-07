export type Todo = {
	_id: { $oid: string };
	text: string;
	done: boolean;
	category_id?: string;
};

export type Category = {
	_id: { $oid: string };
	name: string;
};
