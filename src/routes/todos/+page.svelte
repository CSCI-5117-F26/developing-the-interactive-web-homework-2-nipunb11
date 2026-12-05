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
</script>

<h1>To-dos</h1>
<a href="/done" class="pure-button">See done</a>

<form class="pure-form" onsubmit={addTodo}>
	<input bind:value={text} placeholder="New todo" required />
	<button class="pure-button pure-button-primary">Add</button>
</form>

<TodoList todos={data.todos} onDone={markDone} />
