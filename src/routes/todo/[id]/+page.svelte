<script lang="ts">
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();
	let text = $derived(data.todo.text);
	let saved = $state(false);

	async function update(changes: object) {
		await fetch(`/todo/${data.todo._id.$oid}`, {
			method: 'PATCH',
			body: JSON.stringify(changes)
		});
		await invalidateAll();
	}

	async function save() {
		await update({ text });
		saved = true;
	}
</script>

<div class="header">
	<h1>Todo</h1>
	<a href="/todos" class="pure-button">Back</a>
</div>
<div class="pure-form">
	<textarea class="pure-input-1" bind:value={text} oninput={() => (saved = false)} rows="8"></textarea>
</div>

<p>
	<button class="pure-button pure-button-primary" onclick={save}>{saved ? 'Saved' : 'Save'}</button>
	<button class="pure-button" onclick={() => update({ done: !data.todo.done })}>
		{data.todo.done ? 'Mark not done' : 'Mark done'}
	</button>
</p>
