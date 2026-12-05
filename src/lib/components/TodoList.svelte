<script lang="ts">
	import type { Todo } from '#lib/types.ts';

	let { todos, onDone }: { todos: Todo[]; onDone?: (id: string) => void } = $props();
</script>

<div class="pure-menu">
	<ul class="pure-menu-list">
		{#each todos as todo (todo._id.$oid)}
			<li class="pure-menu-item">
				{#if onDone}
					<input type="checkbox" onchange={() => onDone(todo._id.$oid)} />
				{/if}
				<a href="/todo/{todo._id.$oid}" class="pure-menu-link" class:done={todo.done}>{todo.text}</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	li {
		display: flex;
		align-items: center;
		gap: 0.5em;
		padding-left: 0.5em;
		border-bottom: 1px solid #eee;
	}
	/* keep long todos to one line */
	a {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.done {
		text-decoration: line-through;
		color: gray;
	}
</style>
