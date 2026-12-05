<script lang="ts">
	import type { Todo } from '#lib/types.ts';

	let { todos, onDone }: { todos: Todo[]; onDone?: (id: string) => void } = $props();
</script>

<ul>
	{#each todos as todo (todo._id.$oid)}
		<li>
			{#if onDone}
				<input type="checkbox" onchange={() => onDone(todo._id.$oid)} />
			{/if}
			<a href="/todo/{todo._id.$oid}" class:done={todo.done}>{todo.text}</a>
		</li>
	{/each}
</ul>

<style>
	li {
		display: flex;
		gap: 0.5em;
	}
	/* keep long todos to one line */
	a {
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.done {
		text-decoration: line-through;
		color: gray;
	}
</style>
