<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import TodoList from '#lib/components/TodoList.svelte';

	let { data } = $props();
	let text = $state('');
	let category_id = $derived(data.category._id.$oid);

	async function addTodo(e: SubmitEvent) {
		e.preventDefault();
		await fetch('/todos', { method: 'POST', body: JSON.stringify({ text, category_id }) });
		text = '';
		await invalidateAll();
	}

	async function markDone(id: string) {
		await fetch(`/todo/${id}`, { method: 'PATCH', body: JSON.stringify({ done: true }) });
		await invalidateAll();
	}
</script>

<div class="header">
	<h1>{data.category.name}</h1>
	<div>
		<a href="/done/{category_id}" class="pure-button">See done</a>
		<a href="/todos" class="pure-button">Back</a>
	</div>
</div>

<form class="pure-form" onsubmit={addTodo}>
	<input bind:value={text} placeholder="New todo" required />
	<button class="pure-button pure-button-primary">Add</button>
</form>

<TodoList todos={data.todos} onDone={markDone} />

<style>
	form {
		display: flex;
		gap: 0.5em;
		margin-bottom: 1em;
	}
	input {
		flex: 1;
	}
</style>
