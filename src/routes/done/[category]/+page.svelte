<script lang="ts">
	import TodoList from '#lib/components/TodoList.svelte';

	let { data } = $props();
</script>

<div class="header">
	<h1>Done: {data.category.name}</h1>
	<a href="/todos/{data.category._id.$oid}" class="pure-button">Back</a>
</div>

<TodoList todos={data.todos} />
