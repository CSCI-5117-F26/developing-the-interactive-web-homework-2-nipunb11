<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import TodoList from '#lib/components/TodoList.svelte';

	let { data } = $props();
	let text = $state('');

	async function addTodo(e: SubmitEvent) {
		e.preventDefault();
		await fetch('/todos', { method: 'POST', body: JSON.stringify({ text }) });
		text = '';
		await invalidateAll();
	}

	async function markDone(id: string) {
		await fetch(`/todo/${id}`, { method: 'PATCH', body: JSON.stringify({ done: true }) });
		await invalidateAll();
	}

	let categoryName = $state('');

	async function addCategory(e: SubmitEvent) {
		e.preventDefault();
		await fetch('/categories', { method: 'POST', body: JSON.stringify({ name: categoryName }) });
		categoryName = '';
		await invalidateAll();
	}

	async function deleteCategory(id: string) {
		await fetch(`/categories/${id}`, { method: 'DELETE' });
		await invalidateAll();
	}
</script>

<div class="columns">
	<aside>
		<h3>Categories</h3>
		<ul>
			{#each data.categories as category (category._id.$oid)}
				<li>
					<a href="/todos/{category._id.$oid}" class="pure-button">{category.name}</a>
					<button class="pure-button" onclick={() => deleteCategory(category._id.$oid)}>×</button>
				</li>
			{/each}
		</ul>
		<form class="pure-form" onsubmit={addCategory}>
			<input class="pure-input-1" bind:value={categoryName} placeholder="New category" required />
			<button class="pure-button pure-input-1">Add category</button>
		</form>
	</aside>

	<section>
		<div class="header">
			<h1>To-dos</h1>
			<a href="/done" class="pure-button">See done</a>
		</div>

		<form class="pure-form add-todo" onsubmit={addTodo}>
			<input bind:value={text} placeholder="New todo" required />
			<button class="pure-button pure-button-primary">Add</button>
		</form>

		<TodoList todos={data.todos} onDone={markDone} />
	</section>
</div>

<style>
	.columns {
		display: flex;
		gap: 2em;
	}
	aside {
		width: 13em;
		flex-shrink: 0;
	}
	section {
		flex: 1;
		min-width: 0;
	}
	ul {
		list-style: none;
		padding: 0;
	}
	li {
		display: flex;
		gap: 0.3em;
		margin-bottom: 0.3em;
	}
	aside button.pure-input-1 {
		margin-top: 0.3em;
	}
	/* same width buttons, long names wrap so you see all of it */
	li a {
		flex: 1;
		min-width: 0;
		white-space: normal;
		overflow-wrap: anywhere;
	}
	.add-todo {
		display: flex;
		gap: 0.5em;
		margin-bottom: 1em;
	}
	.add-todo input {
		flex: 1;
	}
</style>
