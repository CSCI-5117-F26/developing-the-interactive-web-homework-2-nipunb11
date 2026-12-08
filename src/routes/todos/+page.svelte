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

<div class="header">
	<h1>To-dos</h1>
	<a href="/done" class="pure-button">See done</a>
</div>

<form class="pure-form" onsubmit={addTodo}>
	<input bind:value={text} placeholder="New todo" required />
	<button class="pure-button pure-button-primary">Add</button>
</form>

<TodoList todos={data.todos} onDone={markDone} />

<h2>Categories</h2>
<div class="pure-menu">
	<ul class="pure-menu-list">
		{#each data.categories as category (category._id.$oid)}
			<li class="pure-menu-item">
				<a href="/todos/{category._id.$oid}" class="pure-menu-link">{category.name}</a>
				<button class="pure-button" onclick={() => deleteCategory(category._id.$oid)}>Delete</button>
			</li>
		{/each}
	</ul>
</div>

<form class="pure-form" onsubmit={addCategory}>
	<input bind:value={categoryName} placeholder="New category" required />
	<button class="pure-button">Add category</button>
</form>

<style>
	form {
		display: flex;
		gap: 0.5em;
		margin-bottom: 1em;
	}
	input {
		flex: 1;
	}
	li {
		display: flex;
		align-items: center;
		border-bottom: 1px solid #eee;
	}
	li a {
		flex: 1;
	}
	.pure-menu {
		margin-bottom: 1em;
	}
</style>
