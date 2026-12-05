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

<a href="/todos">Back to to-dos</a>

<h1>Todo</h1>
<textarea bind:value={text} oninput={() => (saved = false)} rows="8"></textarea>

<button onclick={save}>Save</button>
{#if data.todo.done}
	<span>Done ✓</span>
{:else}
	<button onclick={() => update({ done: true })}>Mark done</button>
{/if}
{#if saved}<span>Saved!</span>{/if}
