<script lang="ts">
	import type { Todo } from '#lib/types.ts';

	let { todos }: { todos: Todo[] } = $props();
</script>

<ul>
	{#each todos as todo (todo._id.$oid)}
		<li><a href="/todo/{todo._id.$oid}">{todo.text}</a></li>
	{/each}
</ul>

<style>
	/* keep long todos to one line */
	a {
		display: block;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
