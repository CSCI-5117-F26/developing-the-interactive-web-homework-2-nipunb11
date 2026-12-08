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
	<label>
		Category
		<select
			value={data.todo.category_id ?? ''}
			onchange={(e) => update({ category_id: e.currentTarget.value })}
		>
			<option value="">None</option>
			{#each data.categories as category (category._id.$oid)}
				<option value={category._id.$oid}>{category.name}</option>
			{/each}
		</select>
	</label>
</div>

<p>
	<button class="pure-button pure-button-primary" onclick={save}>{saved ? 'Saved' : 'Save'}</button>
	<button class="pure-button" onclick={() => update({ done: !data.todo.done })}>
		{data.todo.done ? 'Mark not done' : 'Mark done'}
	</button>
</p>

<style>
	label {
		display: block;
		margin-top: 1em;
	}
</style>
