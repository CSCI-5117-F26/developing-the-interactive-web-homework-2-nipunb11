export type Todo = {
	_id: { $oid: string };
	text: string;
	done: boolean;
};
